"use client"

import { Form, FormInput, FormLabel, FormSubmit } from "@/src/shared/components/forms"

export default function ForgotPasswordForm() {
  return (
    <Form>
        <FormLabel htmlFor="email">Correo Electrónico</FormLabel>
        <FormInput 
            color="violeta"
            type="email"
            id="email"
            placeholder="Ingrea tu correo electrónico"
        />
        <FormSubmit color="violeta" value={"Enviar Instrucciones"}/>
    </Form>
  )
}
