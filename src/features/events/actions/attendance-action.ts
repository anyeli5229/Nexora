"use server"

import { requireAuth } from "@/src/lib/auth-server"
import { eventAttendeesService } from "../services/EventAttendeesServices"
import { getClientIp } from "@/src/shared/utils/ip"
import { rateLimit } from "@/src/lib/limiter"
import { getMinutesDiffFromNow } from "@/src/shared/utils/date"

export async function toggleAttendanceAction(eventId: string) {
    const ip = await getClientIp()
    const { success, reset } = await rateLimit.limit(ip)
    if (!success) {
        return {
            success: false,
            message: `Haz alcanzado el límite de intentos, vuelve a intentarlo en: ${getMinutesDiffFromNow(reset)} minutos`,
            newPermissions: {
                canConfirm: false,
                canCancel: false,
            }
        }
    }

    const { session } = await requireAuth()
    if (!session) {
        return {
            success: false,
            message: "Debes iniciar sesión para realizar esta acción",
            newPermissions: {
                canConfirm: false,
                canCancel: false
            }
        }
    }

    return await eventAttendeesService.toggleAttendance(eventId, session.user)
}