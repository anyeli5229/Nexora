import { User } from "better-auth";
import { eventAttendeesRepository, IEventAttendeesRepository } from "./EventAttendeesRepository";
import { eventRepository, IEventRepository } from "./EventRepository";
import { EventAttendeePolicy } from "../policies/EventAttendeePolicy";
import { INotificationsService, notificationsService } from "../../notifications/services/NotificationsService";

class EventAttendeesService {
    constructor(
        private eventAttendeesRepository: IEventAttendeesRepository,
        private eventRepository: IEventRepository,
        private notificationService: INotificationsService
    ) { }

    async toggleAttendance(eventId: string, user: User) {
        const event = await this.eventRepository.getById(eventId)
        if (!event) {
            return {
                success: false,
                message: "Evento no encontrado",
                newPermissions: {
                    canConfirm: false,
                    canCancel: false
                }
            }
        }

        const isAttending = await this.eventAttendeesRepository.isUserAtending(user.id, eventId)

        if (EventAttendeePolicy.canConfirm(user, event, isAttending)) {
            await this.eventAttendeesRepository.insert(user.id, event.id)
            await this.notificationService.createAndNotify({
                userId: event.createdBy,
                actorName: user.name,
                message: "confirmó la asistencia al evento",
                target: event.title
            })
            return {
                success: true,
                message: `Felicidades! Acabas de confirmar tu asistencia para el evento: ${event.title}`,
                newPermissions: {
                    canConfirm: false,
                    canCancel: true
                }
            }
        }

        if (EventAttendeePolicy.canCancel(user, event, isAttending)) {
            await this.eventAttendeesRepository.remove(user.id, event.id)
            return {
                success: true,
                message: `Cancelaste tu asistencia para el evento: ${event.title}`,
                newPermissions: {
                    canConfirm: true,
                    canCancel: false
                }
            }
        }
    }
}

export const eventAttendeesService = new EventAttendeesService(eventAttendeesRepository, eventRepository, notificationsService)