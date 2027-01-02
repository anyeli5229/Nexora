import { db } from "@/src/db"
import { FullEvent, InsertEvent, InsertEventLocation, SelectEvent } from "../types/events.types"
import { event, eventLocations } from "@/src/db/schemas"
import { format } from "date-fns"
import { eq } from "drizzle-orm"

export interface IEventRepository {
    insert(data: InsertEvent): Promise<void>
    insertLocation(data: InsertEventLocation): Promise<void>
    getUpcomingByUser(userId: string): Promise<SelectEvent[]>
    getUpcoming(): Promise<SelectEvent[]>
    getById(id: string): Promise<SelectEvent | null>
    getFullById(id: string): Promise<FullEvent | null>
    update(data: InsertEvent, eventId: string): Promise<void>
    findUpcomingByCommunityID(communityId:string) : Promise<SelectEvent[]>
    findByCategory(categoryId:string) : Promise<SelectEvent[]>
    delete(eventId:string) : Promise<void>
}

class EventRepository implements IEventRepository {
    async insert(data: InsertEvent): Promise<void> {
        const [insert] = await db.insert(event).values(data).returning()
        if (!insert.virtual && data.location) {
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
                    { createdBy: { eq: userId } },
                    { date: { gte: today } }
                ]
            },
            orderBy: {
                date: "asc"
            }
        })
    }

    async getUpcoming(): Promise<SelectEvent[]> {
        const now = new Date()
        const nowDate = now.toISOString().slice(0, 10)
        const nowTime = now.toTimeString().slice(0, 5)

        return await db.query.event.findMany({
            where: {
                OR: [
                    {date: {gt: nowDate}},
                    {
                        AND: [
                            {date: {eq: nowDate}},
                            {time: {gte: nowTime}}
                        ]
                    }
                ]
            },
            orderBy: {
                date: "asc",
                time: "asc"
            },
            limit: 3
        })
    }

    async getById(id: string): Promise<SelectEvent | null> {
        const result =  await db.query.event.findFirst({
            where: { id },
            with: {
                location: true
            }
        })

        return result ?? null
    }

    async getFullById(id: string): Promise<FullEvent | null> {
        const result = await db.query.event.findFirst({
            where: {
                id
            },
            with: {
                location: true,
                category: true,
                community: true,
                admin: true
            }
        })

        return result ?? null
    }

    async update(data: InsertEvent, eventId: string): Promise<void> {
        const [updatedEvent] = await db.update(event).set(data).where(eq(event.id, eventId)).returning()

        //Se verifica si el evento es presencial desde la base de datos

        if (!updatedEvent.virtual && data.location) {

            const locationExist = await db.query.eventLocations.findFirst({
                where: {
                    eventId: updatedEvent.id
                }
            })

            if (locationExist) {
                await db.update(eventLocations).set(data.location).where(eq(eventLocations.id, updatedEvent.id))
            } else {//de virtual a presencial
                await this.insertLocation({ eventId: updatedEvent.id, ...data.location })
            }

        }

    }

    async findUpcomingByCommunityID(communityId: string): Promise<SelectEvent[]> {
        const today = format(new Date(), "yyyy-MM-dd")

        return await db.query.event.findMany({
            where: {
                communityId,
                date: {
                    gte: today
                }
            },
            limit: 3,
            orderBy: {
                date: "asc"
            }
        })
    }

    async findByCategory(categoryId: string): Promise<SelectEvent[]> {
        const today = format(new Date(), "yyyy-MM-dd")
        const result = await db.query.event.findMany({
            where: {
                categoryId,
                date: {
                    gte: today
                }
            },
            orderBy: {
                date: "asc"
            },
            limit: 10
        })

        return result
    }

    async delete(eventId: string): Promise<void> {
        await db.delete(event).where(eq(event.id, eventId))
    }
}

export const eventRepository = new EventRepository()