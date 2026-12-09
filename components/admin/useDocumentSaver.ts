"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { saveDocument } from "@/lib/admin/actions";
import type { DocType } from "@/lib/admin/types";

/** Shared save logic: new documents get an id/number on first save and move to their edit URL. */
export function useDocumentSaver<T>(type: DocType, initial: { id: number | null; number: number | null; data: T }) {
    const router = useRouter();
    const [data, setDataState] = useState<T>(initial.data);
    const [number, setNumber] = useState<number | null>(initial.number);
    const [savedNumber, setSavedNumber] = useState<number | null>(initial.number);
    const [dirty, setDirty] = useState(initial.id === null);
    const [saving, setSaving] = useState(false);
    const [savedAt, setSavedAt] = useState<Date | null>(null);
    const [error, setError] = useState("");

    const setData = useCallback((update: (prev: T) => T) => {
        setDataState(update);
        setDirty(true);
    }, []);

    const changeNumber = (n: number | null) => {
        setNumber(n);
        setDirty(true);
    };

    const save = async () => {
        setSaving(true);
        setError("");
        try {
            const result = await saveDocument(type, initial.id, type === "invoice" ? number : null, data);
            if (!result.ok) {
                setError(result.error);
                return;
            }
            setNumber(result.number);
            setSavedNumber(result.number);
            setDirty(false);
            setSavedAt(new Date());
            if (initial.id === null) {
                router.replace(`${type === "invoice" ? "/admin/invoices" : "/admin/delivery-notes"}/${result.id}?saved=1`);
            } else {
                router.refresh();
            }
        } catch (e) {
            console.error(e);
            setError("Could not save. Check your connection and try again.");
        } finally {
            setSaving(false);
        }
    };

    return { data, setData, number, savedNumber, changeNumber, dirty, saving, savedAt, error, save };
}
