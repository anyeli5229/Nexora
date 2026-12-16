"use client"

import { Form, FormSubmit } from "@/src/shared/components/forms"
import EventForm from "./EventForm"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { EventInput, EventSchema } from "../schemas/eventSchema"

export default function CreateEvent() {
  const methods = useForm<EventInput>({
    resolver: zodResolver(EventSchema),
    mode: 'all',
    defaultValues: {
      title: '',
      details: '',
      categoryId: '',
      communityId: '',
      availableSeats: 0,
      date: '',
      time: '',
      image: '',
      virtual: false,
      location: {
        placeName: '',
        address: '',
        city: '',
        country: '',
        lat: 25.776311,
        lng: -80.3121477
      }
    }
  })

  return (
    <FormProvider {...methods}>
      <Form>
        <EventForm />
        <FormSubmit value={"Crear evento"} color="rosa" />
      </Form>
    </FormProvider>
  )
}
