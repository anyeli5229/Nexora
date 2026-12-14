import { notificationsService } from "@/src/features/notifications/services/NotificationsService"
import { requireAuth } from "@/src/lib/auth-server"

export async function GET() {

    const { session } = await requireAuth()
    if (!session) return new Response(JSON.stringify(0))

    const notifications = await notificationsService.getUnreadCount(session.user.id)

    return new Response(JSON.stringify(notifications), {
        status: 200,
        headers: {"Content-Type" : "application/json"}
    })
}