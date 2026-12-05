import { community } from "@/src/db/schemas"

export type InsertCommunity = typeof community.$inferInsert
export type SelectCommunity = typeof community.$inferSelect

// type InsertCommunity = InferInsertModel<typeof community>//Para definir types
// type SelectCommunity = InferSelectModel<typeof community>//Para hacer consultas o definir las respuestas (tipos)