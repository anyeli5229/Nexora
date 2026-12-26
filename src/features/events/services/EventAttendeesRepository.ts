import { db } from "@/src/db"

export interface IEventAttendeesRepository {
    isUserAtending(userId: string, eventId: string) : Promise<boolean>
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
}

export const eventAttendeesRepository = new EventAttendeesRepository()