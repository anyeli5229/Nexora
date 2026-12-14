import { notifications } from "@/src/db/schemas";

export type SelectNotifications = typeof notifications.$inferSelect
export type InsertNotifications = typeof notifications.$inferInsert