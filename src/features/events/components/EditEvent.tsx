"use client"

import { Form, FormSubmit } from "@/src/shared/components/forms"
import EventForm from "./EventForm"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { EventInput, EventOutput, EventSchema } from "../schemas/eventSchema"
import { categoriesPromiseType, communitiesPromiseType, SelectEvent } from "../types/events.types"
import { editEventAction } from "../actions/event-actions"

type EditEventProps = {
    communitiesPromise: Promise<communitiesPromiseType[]>
    categoriesPromise: Promise<categoriesPromiseType[]>
    event: SelectEvent
}

export default function EditEvent({ communitiesPromise, categoriesPromise, event }: EditEventProps) {

    const methods = useForm<EventInput, undefined, EventOutput>({
        resolver: zodResolver(EventSchema),
        mode: "all",
        defaultValues: {
            ...event,
            availableSeats: String(event.availableSeats),
            location: event.location ?? undefined
        }
    })

    const onSubmit = async (data: EventOutput) => {
        await editEventAction(data, event.id)
    }

    return (
        <FormProvider {...methods}>
            <Form onSubmit={methods.handleSubmit(onSubmit)} noValidate>
                <EventForm
                    communitiesPromise={communitiesPromise}
                    categoriesPromise={categoriesPromise}
                />

                <FormSubmit value="Guardar cambios" />
            </Form>
        </FormProvider>
    )
}
