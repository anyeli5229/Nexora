import { User } from "better-auth";
import { communityRepository, ICommunityRepository } from "../../communities/services/CommunityRepository";
import { eventRepository, IEventRepository } from "./EventRepository";
import { EventOutput } from "../schemas/eventSchema";
import { CommunityPolicy } from "../../communities/policies/CommunityPolicy";
import { EventPolicy } from "../policies/EventPolicy";
import { notFound } from "next/navigation";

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

    async getEventById(eventId: string) {
        const event = await this.eventRepository.getById(eventId)
        if (!event) notFound()

        return event
    }

    async getEventWithDetails(eventId: string, user?: User) {
        const event = await this.eventRepository.getFullById(eventId)
        if (!event) throw new Error("Evento no encontrado")
        return {
            data: event,
            context: {

            }, 
            permissions: {
                
            }
        }
    }

    async getEventWithPermissions(eventId: string, user: User) {
        const event = await this.getEventById(eventId)
        return {
            data: event,
            context: {
                isAdmin: EventPolicy.isAdmin(user, event)
            },
            permissions: {
                canEdit: EventPolicy.canEdit(user, event),
                canDelete: EventPolicy.canDelete(user, event),
                canViewAttendes: EventPolicy.canViewAttendes(user, event)
            }
        }
    }

    async updateEvent(eventId: string, data: EventOutput, user: User) {
        const community = await this.communityRepository.findById(data.communityId)
        if (!community || !CommunityPolicy.isAdmin(user, community)) {
            throw new Error("No tienes permisos para realizar esta acción")
        }

        const event = await this.getEventWithPermissions(eventId, user)
        if (!event.permissions.canEdit) {
            throw new Error("No tienes permisos para realizar esta acción")
        }

        await this.eventRepository.update({ ...data, createdBy: user.id }, event.data.id)
    }
}

export const eventService = new EventService(eventRepository, communityRepository)