"use client"

import {Form, FormInput, FormLabel, FormSubmit } from "@/components/forms"

export default function LoginForm() {
  return (
    <Form>

      <FormLabel htmlFor="email">Correo Electrónico</FormLabel>
      <FormInput
        type="email"
        id="email"
        placeholder="Ingresa tu correo electrónico"
      />

      <FormLabel htmlFor="password">Contraseña</FormLabel>
      <FormInput
        type="password"
        id="password"
        placeholder="ingresa tu constraseña"
      /> 

      <FormSubmit value={"Iniciar Sesión"}/>
    </Form>
  )
}
