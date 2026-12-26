import { User } from "better-auth"
import { EventPolicy } from "./EventPolicy"
import { SelectEvent } from "../types/events.types"

export class EventAttendeePolicy {

  /**
   * Puede confirmar asistencia
   */
  static canConfirm(user: User, event: SelectEvent, isAttending: boolean): boolean {
    // No puede confirmar si:
    // - El evento ya pasó
    // - Es el admin/owner
    // - Ya está asistiendo
    if (EventPolicy.isPastEvent(event)) return false
    if (EventPolicy.isAdmin(user, event)) return false
    if (isAttending) return false

    return true
  }

  /**
   * Puede cancelar asistencia
  */
  static canCancel(user: User, event: SelectEvent, isAttending: boolean): boolean {
    // No puede cancelar si:
    // - El evento ya pasó
    // - Es el admin/owner
    // - No está asistiendo
    if (EventPolicy.isPastEvent(event)) return false
    if (EventPolicy.isAdmin(user, event)) return false
    if (!isAttending) return false

    return true
  }
}