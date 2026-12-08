import { community } from "@/src/db/schemas"

export type InsertCommunity = typeof community.$inferInsert
export type SelectCommunity = typeof community.$inferSelect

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
    context: CommunityContext,
    permissions: CommunityPermissions
}