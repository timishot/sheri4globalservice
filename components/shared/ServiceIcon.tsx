import { Ship, HardHat, Fuel, ClipboardCheck, type LucideProps } from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/constants";

const icons = {
    ship: Ship,
    hardhat: HardHat,
    fuel: Fuel,
    survey: ClipboardCheck,
} satisfies Record<ServiceIconName, unknown>;

export default function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
    const Icon = icons[name];
    return <Icon {...props} />;
}
