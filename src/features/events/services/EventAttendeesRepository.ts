import { db } from "@/src/db"
import { eventAttendees } from "@/src/db/schemas"
import { and, count, eq } from "drizzle-orm"

export interface IEventAttendeesRepository {
    isUserAtending(userId: string, eventId: string) : Promise<boolean>
    insert(userId: string, eventId: string) : Promise<void>
    remove(userId: string, eventId: string) : Promise<void>
    getAttendeesCount(eventId: string) : Promise<number>
}

class EventAttendeesRepository implements IEventAttendeesRepository{
    async isUserAtending(userId: string, eventId: string): Promise<boolean> {
        const result = await db.query.eventAttendees.findFirst({
            where: {
                AND: [
                    {eventId}, {userId}
                ]
            }
        })
        return !!result
    }

    async insert(userId: string, eventId: string): Promise<void> {
        await db.insert(eventAttendees).values({
            userId,
            eventId
        })
    }

    async remove(userId: string, eventId: string): Promise<void> {
        await db.delete(eventAttendees).where(
            and(
                eq(eventAttendees.userId, userId),
                eq(eventAttendees.eventId, eventId),
            )
        )
    }

    async getAttendeesCount(eventId: string): Promise<number> {
        const [result] = await db.select({total: count()}).from(eventAttendees).where(
            eq(eventAttendees.eventId, eventId)
        )

        return result.total
    }
}

export const eventAttendeesRepository = new EventAttendeesRepository()