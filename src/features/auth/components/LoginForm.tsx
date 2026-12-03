"use client"

import {Form, FormError, FormInput, FormLabel, FormSubmit } from "@/components/forms"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { LoginInput, loginSchema } from "../schemas/authSchema"
import { loginAction } from "../actions/auth-actions"
import toast from "react-hot-toast"
import { redirect } from "next/navigation"

export default function LoginForm() {

  const { register, handleSubmit, formState: { errors }, reset  } = useForm({
      resolver: zodResolver(loginSchema),
      mode: "all"
  })

  const onSubmit = async (data: LoginInput) => {
    const { error, success } = await loginAction(data)
    if(error) toast.error(error)
    if(success) {
      toast.success(success)
      reset()
      redirect("/dashboard")
    }
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
    >

      <FormLabel htmlFor="email">Correo Electrónico</FormLabel>
      <FormInput
        type="email"
        id="email"
        placeholder="Ingresa tu correo electrónico"
        {...register("email")}
      />

      {errors.email && <FormError>{errors.email.message}</FormError>}

      <FormLabel htmlFor="password">Contraseña</FormLabel>
      <FormInput
        type="password"
        id="password"
        placeholder="ingresa tu constraseña"
        {...register("password")}
      /> 

      {errors.password && <FormError>{errors.password.message}</FormError>}

      <FormSubmit value={"Iniciar Sesión"}/>
    </Form>
  )
}
