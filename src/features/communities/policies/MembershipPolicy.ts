import { User } from "better-auth"
import { SelectCommunity } from "../types/community.types"

export class MembershipPolicy {
    static canJoin(user: User, community: SelectCommunity, isMember: boolean) {
        if (isMember || user.id === community.createdBy) return false
        return true
    }

    static canLeave(user: User, community: SelectCommunity, isMember: boolean) {
        if (user.id === community.createdBy) return false
        return isMember //Si eres miembro, se puede salir de la comunidad
    }
}