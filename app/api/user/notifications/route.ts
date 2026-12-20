import { notificationsService } from "@/src/features/notifications/services/NotificationsService"
import { requireAuth } from "@/src/lib/auth-server"

export async function GET() {
    const { session } = await requireAuth()

    if (!session) {
        return Response.json(0)
    }

    const notifications = await notificationsService.getUnreadCount(
        session.user.id
    )

    return Response.json(notifications)
}