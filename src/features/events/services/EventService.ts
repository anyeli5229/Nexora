import { User } from "better-auth";
import { communityRepository, ICommunityRepository } from "../../communities/services/CommunityRepository";
import { eventRepository, IEventRepository } from "./EventRepository";
import { EventOutput } from "../schemas/eventSchema";
import { CommunityPolicy } from "../../communities/policies/CommunityPolicy";
import { EventPolicy } from "../policies/EventPolicy";
import { notFound } from "next/navigation";
import { eventAttendeesRepository, IEventAttendeesRepository } from "./EventAttendeesRepository";
import { Event } from "maplibre-gl";
import { EventAttendeePolicy } from "../policies/EventAttendeePolicy";
import { deleteUTFiles } from "@/src/lib/uploadthing-server";

class EventService {
    constructor(
        private eventRepository: IEventRepository,
        private communityRepository: ICommunityRepository,
        private eventAttendeesRepository: IEventAttendeesRepository,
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

            const attendenceCount = await this.eventAttendeesRepository.getAttendeesCount(event.id)

            return {
                data: event,
                attendenceCount,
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

    async getUpcomingEvents() {
        return await this.eventRepository.getUpcoming()
    }

    async getEventById(eventId: string) {
        const event = await this.eventRepository.getById(eventId)
        if (!event) notFound()

        return event
    }

    async getEventWithDetails(eventId: string, user?: User) {
        const event = await this.eventRepository.getFullById(eventId)
        if (!event) throw new Error("Evento no encontrado")
        
        const isPastEvent = EventPolicy.isPastEvent(event)

        if (!user) {
            return {
                data: event,
                context: {
                    isAdmin: false,
                    isPastEvent
                },
                permissions: null
            }
        }
        const isAttending = await this.eventAttendeesRepository.isUserAtending(user?.id, event.id)
        return {
            data: event,
            context: {
                isAdmin: EventPolicy.isAdmin(user, event),
                isPastEvent
            },
            permissions: {
                canConfirm: EventAttendeePolicy.canConfirm(user, event, isAttending),
                canCancel: EventAttendeePolicy.canCancel(user, event, isAttending)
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

    async getEventAttendees(eventId: string, user: User) {
        const event = await this.getEventById(eventId)
        if (!EventPolicy.canViewAttendes(user, event)) {
            throw new Error("No autorizado")
        }

        const attendees = await this.eventAttendeesRepository.getAttendeesByEventId(event.id)

        return {
            event,
            attendees
        }
    }

    async findEventByCategoryId(categoryId: string) {
        return await this.eventRepository.findByCategory(categoryId)
    }

    async deleteEvent(eventId:string, user: User) {
        const event = await this.getEventById(eventId)
        if(!EventPolicy.canDelete(user, event)) {
            throw new Error("No tienes permisos para eliminar este evento")
        }

        await this.eventRepository.delete(event.id)
        await deleteUTFiles(event.image)

        return {
            error: "",
            success: "Has eliminado correctamente el evento!"
        }
    }
}

export const eventService = new EventService(eventRepository, communityRepository, eventAttendeesRepository)