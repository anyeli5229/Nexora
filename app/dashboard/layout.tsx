import type { ReactNode } from "react";
import { Suspense } from "react";
import DashboardPanel from "@/src/shared/components/dashboard/DashboardPanel";
import NotificationsPanel from "@/src/shared/components/dashboard/NotificationsPanel";
import { getServerSession } from "@/src/lib/auth-server";
import { notificationsService } from "@/src/features/notifications/services/NotificationsService";

async function NotificationsSlot() {
    const session = await getServerSession()

    const notificationsPromise = session
        ? notificationsService.getUnreadCount(session.user.id)
        : Promise.resolve(0)

    return (
        <NotificationsPanel
            notificationsPromise={notificationsPromise}
            userId={session?.user.id ?? null}
        />
    )
}

function NotificationsFallback() {
    return (
        <div className="rounded-xl border border-white/10 bg-[#151522] p-2">
            <span className="block size-5 animate-pulse rounded-md bg-white/10" />
        </div>
    )
}

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {

    return (
        <DashboardPanel
            notifications={
                <Suspense fallback={<NotificationsFallback />}>
                    <NotificationsSlot />
                </Suspense>
            }
        >
            {children}
        </DashboardPanel>
    )
}