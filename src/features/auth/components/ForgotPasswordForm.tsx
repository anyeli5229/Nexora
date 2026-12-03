"use client"

import { Form, FormError, FormInput, FormLabel, FormSubmit } from "@/src/shared/components/forms"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { ForgotPasswordInput, forgotPasswordSchema } from "../schemas/authSchema"
import { forgotPasswordAction } from "../actions/auth-actions"
import toast from "react-hot-toast"

export default function ForgotPasswordForm() {

  const { register, formState: { errors }, handleSubmit, reset }  = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "all"
  })

  const onSubmit = async (data : ForgotPasswordInput) => {
    const { error, success } = await forgotPasswordAction(data)
    if(error) toast.error(error)
    if(success) {
      toast.success(success)
      reset()
    }
  }

  return (
    <Form
      onSubmit={handleSubmit(onSubmit)}
    >
        <FormLabel htmlFor="email">Correo Electrónico</FormLabel>
        <FormInput 
            color="violeta"
            type="email"
            id="email"
            placeholder="Ingrea tu correo electrónico"
            {...register("email")}
        />

        {errors.email && <FormError>{errors.email.message}</FormError>}

        <FormSubmit color="violeta" value={"Enviar Instrucciones"}/>
    </Form>
  )
}
