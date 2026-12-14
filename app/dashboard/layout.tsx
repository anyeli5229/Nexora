import type { ReactNode } from "react"
import DashboardPanel from "@/src/shared/components/dashboard/DashboardPanel"
import NotificationsPanel from "@/src/shared/components/dashboard/NotificationsPanel"
import { requireAuth } from "@/src/lib/auth-server"
import { notificationsService } from "@/src/features/notifications/services/NotificationsService"

async function getUnreadNotifications(): Promise<number> {
    const { session } = await requireAuth()

    if (!session) return 0

    return notificationsService.getUnreadCount(session.user.id)
}

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {

    const notificationsPromise = getUnreadNotifications()

    return (
        <DashboardPanel
            notifications={
                <NotificationsPanel
                    notificationsPromise={notificationsPromise}
                />
            }
        >
            {children}
        </DashboardPanel>
    )
}