import NotificationsList from "@/src/features/notifications/components/NotificationsList"
import { notificationsService } from "@/src/features/notifications/services/NotificationsService"
import { requireAuth } from "@/src/lib/auth-server"
import Heading from "@/src/shared/components/typography/Heading"
import Spinner from "@/src/shared/components/ui/Spinner"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { Metadata } from "next"
import { redirect } from "next/navigation"
import { Suspense } from "react"

const title = "Tus notificaciones"

export const metadata: Metadata = {
    title: generatePageTitle(title)
}

async function NotificationsContent() {
    const { session } = await requireAuth()
    if (!session) redirect("/auth/login")

    const notifications = await notificationsService.getUserNotifications(session.user.id)
    await notificationsService.clearNotifications(session.user.id)

    return (
        <>
            <Heading color="verde" className="text-center">{title}</Heading>
            <NotificationsList notifications={notifications}/>
        </>
    )
}

export default function NotificationsPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                    <Spinner color="verde" size="lg" />
                </div>
            }
        >
            <NotificationsContent />
        </Suspense>
    )
}
