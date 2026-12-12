"use server"

import { requireAuth } from "@/src/lib/auth-server"
import { membershipService } from "../services/MembershipService"

export async function toggleMembershipAction(communityId: string) {
    const { session } = await requireAuth()
    if (!session) {
        return {
            success: false,
            message: "Debes iniciar sesión para realizar esta acción",
            newPermissions: {
                canJoin: false,
                canLeave: false
            }
        }
    }

    const response = await membershipService.togleMembership(communityId, session.user)
    return response
}