"use client"

import { Form, FormError, FormInput, FormLabel, FormSubmit } from "@/src/shared/components/forms"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { RegisterInput, registerSchema } from "../schemas/authSchema"
import { registerAction } from "../actions/auth-actions"
import toast from "react-hot-toast"

export default function RegisterForm() {

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(registerSchema),
        mode: "all"
    })

    const onSubmit = async (data: RegisterInput) => {
        const { error, success } = await registerAction(data)
        if (error) toast.error(error)
        if (success) {
            toast.success(success)
            reset()
        }
    }

    return (
        <Form
            onSubmit={handleSubmit(onSubmit)}
        >
            <FormLabel htmlFor="name">Nombre</FormLabel>
            <FormInput
                color="rosa"
                type="text"
                id="name"
                placeholder="Ingresa tu nombre"
                {...register("name")}
            />

            {errors.name && <FormError>{errors.name.message}</FormError>}

            <FormLabel htmlFor="email">Correo Electrónico</FormLabel>
            <FormInput
                color="rosa"
                type="email"
                id="email"
                placeholder="Ingresa tu correo electrónico"
                {...register("email")}
            />

            {errors.email && <FormError>{errors.email.message}</FormError>}

            <FormLabel htmlFor="password">Contraseña</FormLabel>
            <FormInput
                color="rosa"
                type="password"
                id="password"
                placeholder="Ingresa tu contraseña"
                {...register("password")}
            />

            {errors.password && <FormError>{errors.password.message}</FormError>}

            <FormLabel htmlFor="password_confirmation">Repetir Contraseña</FormLabel>
            <FormInput
                color="rosa"
                type="password"
                id="password_confirmation"
                placeholder="Repite tu contraseña"
                {...register("passwordConfirmation")}
            />

            {errors.passwordConfirmation && <FormError>{errors.passwordConfirmation.message}</FormError>}

            <FormSubmit color="rosa" value={"Registrarme"} />
        </Form>
    )
}
