import { Search } from "lucide-react";
import type { CompanyKey } from "@/lib/admin/types";

export default function ListFilters({ q, company, placeholder }: { q: string; company?: CompanyKey; placeholder: string }) {
    return (
        <form className="flex flex-col gap-2 sm:flex-row" role="search">
            <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input name="q" defaultValue={q} placeholder={placeholder} className="admin-input pl-9" />
            </div>
            <select name="company" defaultValue={company ?? ""} className="admin-input sm:w-56">
                <option value="">All companies</option>
                <option value="rotak">Rotak Global Logistics</option>
                <option value="sheri4">Sheri4 Logistics</option>
            </select>
            <button className="btn-sm bg-secondary text-white hover:bg-navy-900">Search</button>
        </form>
    );
}
