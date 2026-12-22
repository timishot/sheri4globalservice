import "server-only";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createClient, type Client, type InValue } from "@libsql/client";
import { companyKeys, defaultSettings } from "./defaults";
import type {
    CompanyKey,
    DeliveryData,
    DocRecord,
    DocType,
    InvoiceData,
    Settings,
} from "./types";

// Online: a hosted SQLite database (Turso), set with TURSO_DATABASE_URL and
// TURSO_AUTH_TOKEN. Otherwise: a single file on this computer or server.
const remoteUrl = process.env.TURSO_DATABASE_URL;
const dataDir = process.env.ADMIN_DATA_DIR ?? path.join(process.cwd(), "data");

/** Vercel wipes its own disk, so there it must be the online database. */
export const storageConfigured = () => Boolean(remoteUrl) || !process.env.VERCEL;

type Db = Pick<Client, "execute">;

let ready: Promise<Client> | undefined;

async function open() {
    if (!storageConfigured()) throw new Error("TURSO_DATABASE_URL is not set, so documents can't be saved.");
    if (!remoteUrl) mkdirSync(dataDir, { recursive: true });
    const client = createClient(
        remoteUrl
            ? { url: remoteUrl, authToken: process.env.TURSO_AUTH_TOKEN }
            : { url: pathToFileURL(path.join(dataDir, "admin.sqlite")).href },
    );
    if (!remoteUrl) await client.execute("PRAGMA journal_mode = WAL");
    await client.batch(
        [
            `CREATE TABLE IF NOT EXISTS documents (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                type TEXT NOT NULL CHECK (type IN ('invoice', 'delivery')),
                company TEXT NOT NULL CHECK (company IN ('rotak', 'sheri4')),
                number INTEGER NOT NULL,
                search TEXT NOT NULL DEFAULT '',
                data TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now')),
                updated_at TEXT NOT NULL DEFAULT (datetime('now'))
            )`,
            "CREATE INDEX IF NOT EXISTS documents_type_company ON documents (type, company, number)",
            "CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)",
            "CREATE TABLE IF NOT EXISTS login_attempts (key TEXT PRIMARY KEY, count INTEGER NOT NULL, until INTEGER NOT NULL)",
        ],
        "write",
    );
    return client;
}

function getDb() {
    // If opening fails, let the next request try again.
    ready ??= open().catch((e) => {
        ready = undefined;
        throw e;
    });
    return ready;
}

async function first<T>(db: Db, sql: string, args: InValue[] = []) {
    return (await db.execute({ sql, args })).rows[0] as unknown as T | undefined;
}

/* ---------- input cleaning ---------- */

const str = (v: unknown, max = 500) => (typeof v === "string" ? v : v == null ? "" : String(v)).slice(0, max).trim();
const num = (v: unknown) => {
    const n = typeof v === "number" ? v : Number(String(v ?? "").replace(/,/g, ""));
    return Number.isFinite(n) ? n : 0;
};
const company = (v: unknown): CompanyKey => (companyKeys.includes(v as CompanyKey) ? (v as CompanyKey) : "rotak");
const arr = (v: unknown) => (Array.isArray(v) ? v.slice(0, 50) : []);
const signature = (v: unknown) => {
    const s = typeof v === "string" ? v : "";
    return /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(s) && s.length < 800_000 ? s : "";
};

export function cleanInvoice(input: unknown): InvoiceData {
    const d = (input ?? {}) as Record<string, unknown>;
    return {
        company: company(d.company),
        title: str(d.title, 80) || "ProForma Invoice",
        date: str(d.date, 10),
        dueDate: str(d.dueDate, 10),
        customerId: str(d.customerId, 80),
        tin: str(d.tin, 80),
        billToName: str(d.billToName, 200),
        billToAddress: str(d.billToAddress, 1000),
        items: arr(d.items).map((i) => {
            const it = (i ?? {}) as Record<string, unknown>;
            return { description: str(it.description, 300), quantity: num(it.quantity), rate: num(it.rate) };
        }),
        currencyLabel: str(d.currencyLabel, 20) || "NAIRA",
        bankName: str(d.bankName, 100),
        accountName: str(d.accountName, 150),
        accountNumber: str(d.accountNumber, 40),
        notes: str(d.notes, 2000),
    };
}

export function cleanDelivery(input: unknown): DeliveryData {
    const d = (input ?? {}) as Record<string, unknown>;
    return {
        company: company(d.company),
        invoiceNumber: str(d.invoiceNumber, 40),
        date: str(d.date, 10),
        deliveryToVessel: str(d.deliveryToVessel, 200),
        deliveryToLocation: str(d.deliveryToLocation, 200),
        intro: str(d.intro, 300),
        items: arr(d.items).map((i) => {
            const it = (i ?? {}) as Record<string, unknown>;
            return {
                vessel: str(it.vessel, 200),
                product: str(it.product, 300),
                quantity: str(it.quantity, 60),
                comments: str(it.comments, 500),
            };
        }),
        signInstruction: str(d.signInstruction, 300),
        deliveredByName: str(d.deliveredByName, 150),
        signature: signature(d.signature),
        receivedByName: str(d.receivedByName, 150),
    };
}

export function cleanSettings(input: unknown): Settings {
    const d = (input ?? {}) as Record<string, unknown>;
    const companies = (d.companies ?? {}) as Record<string, Record<string, unknown>>;
    const out: Settings = { ...defaultSettings, companies: { ...defaultSettings.companies } };
    for (const key of companyKeys) {
        const c = companies[key] ?? {};
        const fallback = defaultSettings.companies[key];
        out.companies[key] = {
            displayName: str(c.displayName, 120) || fallback.displayName,
            address: str(c.address, 300),
            bankName: str(c.bankName, 100),
            accountName: str(c.accountName, 150),
            accountNumber: str(c.accountNumber, 40),
            startInvoiceNumber: Math.max(1, Math.floor(num(c.startInvoiceNumber)) || fallback.startInvoiceNumber),
        };
    }
    out.deliveredByName = str(d.deliveredByName, 150);
    out.signature = signature(d.signature);
    return out;
}

/* ---------- settings ---------- */

export async function getSettings(db?: Db): Promise<Settings> {
    const row = await first<{ value: string }>(db ?? (await getDb()), "SELECT value FROM settings WHERE key = 'settings'");
    if (!row) return defaultSettings;
    try {
        return cleanSettings(JSON.parse(row.value));
    } catch {
        return defaultSettings;
    }
}

export async function saveSettings(settings: Settings) {
    await (await getDb()).execute({
        sql: "INSERT INTO settings (key, value) VALUES ('settings', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        args: [JSON.stringify(cleanSettings(settings))],
    });
}

/* ---------- documents ---------- */

interface Row {
    id: number;
    type: DocType;
    company: CompanyKey;
    number: number;
    data: string;
    created_at: string;
    updated_at: string;
}

const toRecord = <T,>(row: Row): DocRecord<T> => ({
    id: row.id,
    type: row.type,
    company: row.company,
    number: row.number,
    data: JSON.parse(row.data) as T,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
});

export async function nextInvoiceNumber(c: CompanyKey, tx?: Db): Promise<number> {
    const db = tx ?? (await getDb());
    const row = await first<{ max: number | null }>(
        db,
        "SELECT MAX(number) AS max FROM documents WHERE type = 'invoice' AND company = ?",
        [c],
    );
    const start = (await getSettings(db)).companies[c].startInvoiceNumber;
    return Math.max(start, (row?.max ?? 0) + 1);
}

function searchText(type: DocType, data: InvoiceData | DeliveryData) {
    if (type === "invoice") {
        const d = data as InvoiceData;
        return [d.billToName, d.billToAddress, d.customerId, ...d.items.map((i) => i.description)].join(" ").toLowerCase();
    }
    const d = data as DeliveryData;
    return [d.invoiceNumber, d.deliveryToVessel, d.deliveryToLocation, ...d.items.map((i) => `${i.vessel} ${i.product}`)]
        .join(" ")
        .toLowerCase();
}

export async function listDocuments<T>(
    type: DocType,
    opts: { company?: CompanyKey; q?: string; limit?: number } = {},
): Promise<DocRecord<T>[]> {
    const where = ["type = ?"];
    const params: InValue[] = [type];
    if (opts.company) {
        where.push("company = ?");
        params.push(opts.company);
    }
    const q = opts.q?.trim().toLowerCase();
    if (q) {
        where.push("(search LIKE ? ESCAPE '\\' OR CAST(number AS TEXT) LIKE ?)");
        const like = `%${q.replace(/[\\%_]/g, (m) => `\\${m}`)}%`;
        params.push(like, like);
    }
    params.push(opts.limit ?? 500);
    const { rows } = await (await getDb()).execute({
        sql: `SELECT * FROM documents WHERE ${where.join(" AND ")} ORDER BY created_at DESC, id DESC LIMIT ?`,
        args: params,
    });
    return (rows as unknown as Row[]).map((r) => toRecord<T>(r));
}

export async function getDocument<T>(type: DocType, id: number): Promise<DocRecord<T> | null> {
    if (!Number.isSafeInteger(id)) return null;
    const row = await first<Row>(await getDb(), "SELECT * FROM documents WHERE type = ? AND id = ?", [type, id]);
    return row ? toRecord<T>(row) : null;
}

export async function countDocuments(type: DocType) {
    return (await first<{ n: number }>(await getDb(), "SELECT COUNT(*) AS n FROM documents WHERE type = ?", [type]))?.n ?? 0;
}

async function numberTaken(db: Db, type: DocType, c: CompanyKey, number: number, exceptId?: number) {
    return !!(await first(db, "SELECT 1 FROM documents WHERE type = ? AND company = ? AND number = ? AND id IS NOT ?", [
        type,
        c,
        number,
        exceptId ?? null,
    ]));
}

/**
 * Create or update a document. New invoices get the next number for their
 * company at the moment of saving; existing ones keep (or change to) the
 * number given, as long as no other invoice of that company uses it.
 */
export async function saveDocument(
    type: DocType,
    data: InvoiceData | DeliveryData,
    opts: { id?: number; number?: number },
): Promise<{ id: number; number: number } | { error: string }> {
    // A write transaction, so two people saving at once can't get the same number.
    const tx = await (await getDb()).transaction("write");
    try {
        let number: number;
        if (type === "invoice") {
            number = opts.number && opts.number > 0 ? Math.floor(opts.number) : await nextInvoiceNumber(data.company, tx);
            if (await numberTaken(tx, "invoice", data.company, number, opts.id)) {
                return { error: `Invoice number ${number} is already used for this company.` };
            }
        } else {
            // Delivery notes are filed under the invoice number they relate to.
            number = Math.floor(num((data as DeliveryData).invoiceNumber));
        }

        const json = JSON.stringify(data);
        const search = searchText(type, data);
        let id = opts.id;
        if (id) {
            const res = await tx.execute({
                sql: "UPDATE documents SET company = ?, number = ?, data = ?, search = ?, updated_at = datetime('now') WHERE id = ? AND type = ?",
                args: [data.company, number, json, search, id, type],
            });
            if (res.rowsAffected === 0) return { error: "This document no longer exists." };
        } else {
            const res = await tx.execute({
                sql: "INSERT INTO documents (type, company, number, data, search) VALUES (?, ?, ?, ?, ?)",
                args: [type, data.company, number, json, search],
            });
            id = Number(res.lastInsertRowid);
        }
        await tx.commit();
        return { id, number };
    } finally {
        // Undoes everything unless it was committed.
        tx.close();
    }
}

export async function deleteDocument(type: DocType, id: number) {
    await (await getDb()).execute({ sql: "DELETE FROM documents WHERE type = ? AND id = ?", args: [type, id] });
}

/* ---------- failed sign-ins ---------- */

// Kept in the database because Vercel runs several copies of the server.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

export async function loginBlocked(key: string) {
    const row = await first<{ count: number }>(
        await getDb(),
        "SELECT count FROM login_attempts WHERE key = ? AND until > ?",
        [key, Date.now()],
    );
    return (row?.count ?? 0) >= MAX_ATTEMPTS;
}

export async function recordFailedLogin(key: string) {
    const now = Date.now();
    await (await getDb()).batch(
        [
            { sql: "DELETE FROM login_attempts WHERE until <= ?", args: [now] },
            {
                sql: "INSERT INTO login_attempts (key, count, until) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = count + 1",
                args: [key, now + WINDOW_MS],
            },
        ],
        "write",
    );
}

export async function clearFailedLogins(key: string) {
    await (await getDb()).execute({ sql: "DELETE FROM login_attempts WHERE key = ?", args: [key] });
}
