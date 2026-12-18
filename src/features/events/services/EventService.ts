import { User } from "better-auth";
import { communityRepository, ICommunityRepository } from "../../communities/services/CommunityRepository";
import { eventRepository, IEventRepository } from "./EventRepository";
import { EventOutput } from "../schemas/eventSchema";
import { CommunityPolicy } from "../../communities/policies/CommunityPolicy";
import { EventPolicy } from "../policies/EventPolicy";

class EventService {
    constructor(
        private eventRepository: IEventRepository,
        private communityRepository: ICommunityRepository
    ) { }

    async createEvent(data: EventOutput, user: User) {
        const community = await this.communityRepository.findById(data.communityId)
        if (!community || !CommunityPolicy.isAdmin(user, community)) {
            throw new Error("No tienes permisos para realizar esta acción")
        }

        await this.eventRepository.insert({ ...data, createdBy: user.id })
    }

    async getUpcomingEventByUser(user: User) {
        const upComingEvents = await this.eventRepository.getUpcomingByUser(user.id)
        const enriched = await Promise.all(upComingEvents.map(async (event) => {
            return {
                data: event,
                attendenceCount: 0,
                context: {
                    isAdmin: EventPolicy.isAdmin(user, event)
                },
                permissions: {
                    canViewAttendes: EventPolicy.canViewAttendes(user, event),
                    canEdit: EventPolicy.canEdit(user, event),
                    canDelete: EventPolicy.canDelete(user, event)
                }
            }
        }))

        return enriched
    }
}

export const eventService = new EventService(eventRepository, communityRepository)