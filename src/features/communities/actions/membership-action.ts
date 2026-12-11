"use server"

import { requireAuth } from "@/src/lib/auth-server"
import { membershipService } from "../services/MembershipService"

export async function toggleMembershipAction(communityId: string) {
    const {session} = await requireAuth()
    if (!session) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    await membershipService.togleMembership(communityId, session.user)
}