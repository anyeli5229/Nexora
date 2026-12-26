"use server"

import { requireAuth } from "@/src/lib/auth-server"
import { eventAttendeesService } from "../services/EventAttendeesServices"

export async function toggleAttendanceAction(eventId: string) {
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