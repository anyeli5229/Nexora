import { community, communityMembers } from "@/src/db/schemas"
import { User } from "../../auth/types/auth.types"

export type InsertCommunity = typeof community.$inferInsert
export type SelectCommunity = typeof community.$inferSelect

export type SelectCommunityMembers = typeof communityMembers.$inferSelect

export type JoinedCommunity = SelectCommunityMembers & {
    community: SelectCommunity,
    user: User
}

// type InsertCommunity = InferInsertModel<typeof community>//Para definir types
// type SelectCommunity = InferSelectModel<typeof community>//Para hacer consultas o definir las respuestas (tipos)

export type CommunityPermissions = {
    canEdit: boolean
    canDelete: boolean 
    canJoin: boolean 
    canLeave: boolean
    canViewMembers: boolean
}

export type CommunityContext = {
    isAdmin: boolean
    isMember: boolean
}

export type CommunityWithPermission = {
    data: SelectCommunity,
    memberCount: number,
    context: CommunityContext,
    permissions: CommunityPermissions
}

export type CommunityWithMembersCount = Omit <SelectCommunity, 'createdAt' | 'createdBy'> & {
    membersCount: number
}