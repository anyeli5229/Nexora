"use client"

import { Form, FormSubmit } from "@/src/shared/components/forms"
import EventForm from "./EventForm"
import { FormProvider, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { EventInput, EventOutput, EventSchema } from "../schemas/eventSchema"
import { categoriesPromiseType, communitiesPromiseType } from "../types/events.types"
import { createEventAction } from "../actions/event-actions"
import toast from "react-hot-toast"
import { redirect } from "next/navigation"

type CreateEventProps = {
  communitiesPromise: Promise<communitiesPromiseType[]>
  categoriesPromise: Promise<categoriesPromiseType[]>
}

export default function CreateEvent({ communitiesPromise, categoriesPromise }: CreateEventProps) {

  //useForm<TFieldValues, TContext, TTransformedValues>()
  const methods = useForm<EventInput, undefined, EventOutput>({
    resolver: zodResolver(EventSchema),
    mode: 'all',
    defaultValues: {
      title: '',
      details: '',
      categoryId: '',
      communityId: '',
      availableSeats: '',
      date: '',
      time: '',
      image: '',
      virtual: false,
      location: {
        placeName: '',
        address: '',
        city: '',
        country: '',
        lat: 22.77904110872908,
        lng: -102.56589523957234
      }
    }
  })

  // Evento que permite a los amantes de la programación en React compartir sus conocimientos, gustos y divertirse entre ellos.
  const onSubmit = async (data: EventOutput) => {
    const { error, success } = await createEventAction(data)

    if (error) toast.error(error)

    if (success) {
      toast.success(success)
      redirect("/dashboard/events")
    }
  }


  return (
    <FormProvider {...methods}>
      <Form onSubmit={methods.handleSubmit(onSubmit)} noValidate>
        <EventForm communitiesPromise={communitiesPromise} categoriesPromise={categoriesPromise} color="rosa" />
        <FormSubmit value={"Crear evento"} color="rosa" />
      </Form>
    </FormProvider>
  )
}
