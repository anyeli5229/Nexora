import { db } from "@/src/db"
import { InsertEvent, SelectEvent } from "../types/events.types"
import { event, eventLocations } from "@/src/db/schemas"
import { format } from "date-fns"
import { eq } from "drizzle-orm"

export interface IEventRepository {
    insert(data:InsertEvent): Promise<void>
    getUpcomingByUser(userId:string): Promise<SelectEvent[]>
}

class EventRepository implements IEventRepository {
    async insert(data: InsertEvent): Promise<void> {
        const [insert] = await db.insert(event).values(data).returning()
        if(!insert.virtual && data.location) {
            await db.insert(eventLocations).values({
                eventId: insert.id,
                ...data.location
            })
        }
    }

    async getUpcomingByUser(userId: string): Promise<SelectEvent[]> {
        const today = format(new Date(), "yyyy-MM-dd")
        return await db.query.event.findMany({
            where: {
                AND: [
                    {createdBy: {eq: userId}},
                    {date: {gte: today}}
                ]
            },
            orderBy: {
                date: "asc"
            }
        })
    }
}

export const eventRepository = new EventRepository()