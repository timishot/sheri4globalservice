import type { CompanyKey } from "@/lib/admin/types";
import { companyMeta } from "@/lib/admin/defaults";

export default function CompanyBadge({ company }: { company: CompanyKey }) {
    return (
        <span
            className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                company === "rotak" ? "bg-primary/10 text-primary" : "bg-gold/20 text-gold-dark"
            }`}
        >
            {companyMeta[company].label}
        </span>
    );
}
