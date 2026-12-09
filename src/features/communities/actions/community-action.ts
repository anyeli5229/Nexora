"use server"
import { requireAuth } from "@/src/lib/auth-server";
import { CommunityInput, CommunitySchema } from "../schemas/communitySchema";
import { communityService } from "../services/CommunityService";
import { CheckPasswordInput, CheckPasswordSchema } from "../../auth/schemas/authSchema";


export async function createCommunityAction(input: CommunityInput) {
    const { session } = await requireAuth()
    if (!session) {//No autenticado
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    const data = CommunitySchema.safeParse(input)
    if (!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    await communityService.createCommunity(data.data, session.user.id)

    return {
        error: "",
        success: "Comunidad creada correctamente!"
    }
}

export async function editCommunityAction(input: CommunityInput, id: string) {
    const { session } = await requireAuth()
    if (!session) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    const data = CommunitySchema.safeParse(input)
    if (!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    await communityService.updateCommunity(data.data, id, session.user)

    return {
        error: "",
        success: "Has actualizado correctamente tu comunidad!"
    }
}

export async function deleteCommunityAction(input: CheckPasswordInput, communityId: string) {
    const { session } = await requireAuth()
    if (!session) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    const data = CheckPasswordSchema.safeParse(input)
    if (!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    return await communityService.deleteCommunity(communityId, input.password, session.user)
}