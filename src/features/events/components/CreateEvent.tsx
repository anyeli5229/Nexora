"use client"

import { Form, FormSubmit } from "@/src/shared/components/forms"
import EventForm from "./EventForm"

export default function CreateEvent() {
  return (
    <Form>

        <EventForm/>

        <FormSubmit value={"Crear evento"} color="rosa"/>
    </Form>
  )
}
