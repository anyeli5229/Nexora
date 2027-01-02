"use server"

import { requireAuth } from "@/src/lib/auth-server";
import { EventOutput, EventSchema } from "../schemas/eventSchema";
import { eventService } from "../services/EventService";

export async function createEventAction(input: EventOutput) {
    const { session } = await requireAuth()
    if (!session) return {
        error: "Hubo un error",
        success: ""
    }

    const data = EventSchema.safeParse(input)
    if (!data.success) return {
        error: "Hubo un error",
        success: ""
    }
    await eventService.createEvent(data.data, session.user)

    return {
        error: "",
        success: "Evento creado correctamente!"
    }
}

export async function editEventAction(input: EventOutput, eventId: string) {
    const { session } = await requireAuth()
    if (!session) return {
        error: "Hubo un error",
        success: ""
    }

    const data = EventSchema.safeParse(input)
    if (!data.success) return {
        error: "Hubo un error",
        success: ""
    }

    await eventService.updateEvent(eventId, data.data, session.user)
}

export async function deleteEventAction(eventId: string) {
    const { session } = await requireAuth()
    if (!session) return {
        error: "Hubo un error",
        success: ""
    }

    return await eventService.deleteEvent(eventId, session.user)
}