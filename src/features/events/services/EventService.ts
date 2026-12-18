import { User } from "better-auth";
import { communityRepository, ICommunityRepository } from "../../communities/services/CommunityRepository";
import { eventRepository, IEventRepository } from "./EventRepository";
import { EventInput } from "../schemas/eventSchema";
import { CommunityPolicy } from "../../communities/policies/CommunityPolicy";

class EventService {
    constructor(
        private eventRepository : IEventRepository,
        private communityRepository: ICommunityRepository
    ){}

    async createEvent(data:EventInput, user: User) {
        const community = await this.communityRepository.findById(data.communityId)
        if(!community || !CommunityPolicy.isAdmin(user, community)) {
            throw new Error("No tienes permisos para realizar esta acción")
        }

        await this.eventRepository.insert({...data, createdBy: user.id})
    }
}

export const eventService = new EventService(eventRepository, communityRepository)