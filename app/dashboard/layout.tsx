import type { ReactNode } from "react";
import DashboardPanel from "@/src/shared/components/dashboard/DashboardPanel";

export default function DashboardLayout({children}: Readonly<{ children: ReactNode }>) {
    return (
        <DashboardPanel>
            {children}
        </DashboardPanel>
    )
}