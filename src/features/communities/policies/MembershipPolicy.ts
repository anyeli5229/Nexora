export class MembershipPolicy {
    static canJoin(isAdmin: boolean, isMember: boolean) {
        if (isMember || isAdmin) return false
        return true
    }

    static canLeave(isAdmin: boolean, isMember: boolean) {
        if (isAdmin) return false
        return isMember //Si eres miembro, se puede salir de la comunidad
    }
}