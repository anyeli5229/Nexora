import { db } from "@/src/db"
import { InsertEvent, InsertEventLocation, SelectEvent } from "../types/events.types"
import { event, eventLocations } from "@/src/db/schemas"
import { format } from "date-fns"
import { eq } from "drizzle-orm"

export interface IEventRepository {
    insert(data:InsertEvent): Promise<void>
    insertLocation(data:InsertEventLocation): Promise<void>
    getUpcomingByUser(userId:string): Promise<SelectEvent[]>
    getById(id: string) : Promise<SelectEvent | undefined>
    update(data:InsertEvent, eventId: string): Promise<void>
}

class EventRepository implements IEventRepository {
    async insert(data: InsertEvent): Promise<void> {
        const [insert] = await db.insert(event).values(data).returning()
        if(!insert.virtual && data.location) {
            await this.insertLocation({
                eventId: insert.id,
                ...data.location
            })
        }
    }

    async insertLocation(data: InsertEventLocation): Promise<void> {
        await db.insert(eventLocations).values(data)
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

    async getById(id: string): Promise<SelectEvent | undefined> {
        return await db.query.event.findFirst({
            where: { id },
            with: {
                location: true
            }
        })
    }

    async update(data: InsertEvent, eventId: string): Promise<void> {
        const [updatedEvent] = await db.update(event).set(data).where(eq(event.id, eventId)).returning()

        //Se verifica si el evento es presencial desde la base de datos

        if(!updatedEvent.virtual && data.location) {

            const locationExist = await db.query.eventLocations.findFirst({
                where: {
                    eventId: updatedEvent.id
                }
            })

            if(locationExist) {
                await db.update(eventLocations).set(data.location).where(eq(eventLocations.id, updatedEvent.id))
            } else {//de virtual a presencial
                await this.insertLocation({eventId: updatedEvent.id, ...data.location})
            }

        }

    }
}

export const eventRepository = new EventRepository()