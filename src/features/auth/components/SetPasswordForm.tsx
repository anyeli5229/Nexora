"use client"

import { Form, FormError, FormInput, FormLabel, FormSubmit } from "@/src/shared/components/forms"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { SetPasswordInput, setPasswordSchema } from "../schemas/authSchema"
import { redirect, useSearchParams } from "next/navigation"
import { setPasswordAction } from "../actions/auth-actions"
import toast from "react-hot-toast"

export default function SetPasswordForm() {

    const searchParams = useSearchParams()
    const token = searchParams.get("token")
    if(!token) redirect("/auth/forgot-password")

    const { register, formState: {errors}, handleSubmit} = useForm({
        resolver: zodResolver(setPasswordSchema),
        mode: "all"
    })

    const onSubmit = async (data: SetPasswordInput) => {
        const { error, success } = await setPasswordAction(data, token)
        if(error) toast.error(error)
        if(success) {
            toast.success(success)
            redirect("/auth/login")
        }
    }

    return (
        <Form
            onSubmit={handleSubmit(onSubmit)}
        >
            <FormLabel htmlFor="newPassword">Nueva Contraseña</FormLabel>
            <FormInput
                type="password"
                id="newPassword"
                placeholder="Ingresa tu nueva contraseña"
                color="verde"
                {...register("newPassword")}
            />

            {errors.newPassword && <FormError>{errors.newPassword.message}</FormError>}

            <FormLabel htmlFor="password_confirmation">Repetir Contraseña</FormLabel>
            <FormInput
                type="password"
                id="password_confirmation"
                placeholder="Repite tu contraseña"
                color="verde"
                {...register("passwordConfirmation")}
            />

            {errors.passwordConfirmation && <FormError>{errors.passwordConfirmation.message}</FormError>}

            <FormSubmit color="verde" value={"Reestablecer Contraseña"} />
        </Form>
    )
}
