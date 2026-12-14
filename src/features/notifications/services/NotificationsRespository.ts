import { db } from "@/src/db"
import { InsertNotifications, SelectNotifications } from "../types/notifications.types"
import { notifications } from "@/src/db/schemas"
import { and, count, eq } from "drizzle-orm"

export interface INotificationsRepository {
    create(data: InsertNotifications): Promise<SelectNotifications>
    getUnreadCount(userId: string): Promise<number>
    findByUser(userId: string): Promise<SelectNotifications[]>
    delete(userId: string): Promise<void>
}

class NotificationsRepository implements INotificationsRepository {
    async create(data: InsertNotifications): Promise<SelectNotifications> {
        const [result] = await db.insert(notifications).values(data).returning()
        return result
    }

    async getUnreadCount(userId: string): Promise<number> {
        const [result] = await db.select({ total: count() }).from(notifications)
            .where(
                and(
                    eq(notifications.userId, userId),
                    eq(notifications.read, false)
                )
            )

        return result.total
    }

    async findByUser(userId: string): Promise<SelectNotifications[]> {
        return await db.query.notifications.findMany({
            where: {
                userId: { eq: userId },
            },
            limit: 10,
            orderBy: { createdAt: "desc" }
        })
        // return await db.query.notifications.findMany({
        //     where: {
        //         AND: [
        //             {userId: {eq: userId}},
        //             {read: {eq:false}}
        //         ]
        //     },
        //     limit: 10,
        //     orderBy: {createdAt: "desc"}
        // })
    }

    async delete(userId: string): Promise<void> {
        await db.update(notifications).set({
            read: true
        }).where(eq(notifications.userId, userId))
    }
}

export const notificationsRepository = new NotificationsRepository()