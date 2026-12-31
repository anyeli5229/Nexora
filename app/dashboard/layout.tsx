import type { ReactNode } from "react"
import { Suspense } from "react"
import DashboardPanel from "@/src/shared/components/dashboard/DashboardPanel"
import NotificationsPanel from "@/src/shared/components/dashboard/NotificationsPanel"
import { getServerSession } from "@/src/lib/auth-server"
import { notificationsService } from "@/src/features/notifications/services/NotificationsService"
import Spinner from "@/src/shared/components/ui/Spinner"

async function DashboardContent({ children }: { children: ReactNode }) {
    const session = await getServerSession()
    const userId = session?.user.id ?? ""

    const notificationsPromise = session
        ? notificationsService.getUnreadCount(userId)
        : Promise.resolve(0)

    return (
        <DashboardPanel
            userId={userId}
            notifications={
                <NotificationsPanel
                    notificationsPromise={notificationsPromise}
                    userId={userId || null}
                />
            }
        >
            {children}
        </DashboardPanel>
    )
}

export default function DashboardLayout({ children }: Readonly<{ children: ReactNode }>) {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner color="verde" size="lg" />
                </div>
            }
        >
            <DashboardContent>{children}</DashboardContent>
        </Suspense>
    )
}