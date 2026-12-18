import { db } from "@/src/db"
import { InsertEvent } from "../types/events.types"
import { event, eventLocations } from "@/src/db/schemas"

export interface IEventRepository {
    insert(data:InsertEvent): Promise<void>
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
}

export const eventRepository = new EventRepository()