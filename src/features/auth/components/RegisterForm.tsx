"use client"

import { Form, FormInput, FormLabel, FormSubmit } from "@/src/shared/components/forms"

export default function RegisterForm() {
    return (
        <Form>
            <FormLabel htmlFor="name">Nombre</FormLabel>
            <FormInput
                color="rosa"
                type="text"
                id="name"
                placeholder="Ingresa tu nombre"
            />

            <FormLabel htmlFor="email">Correo Electrónico</FormLabel>
            <FormInput
                color="rosa"
                type="email"
                id="email"
                placeholder="Ingresa tu correo electrónico"
            />

            <FormLabel htmlFor="password">Contraseña</FormLabel>
            <FormInput
                color="rosa"
                type="password"
                id="password"
                placeholder="Ingresa tu contraseña"
            />
            <FormLabel htmlFor="password_confirmation">Repetir Contraseña</FormLabel>
            <FormInput
                color="rosa"
                type="password"
                id="password_confirmation"
                placeholder="Repite tu contraseña"
            />

            <FormSubmit color="rosa" value={"Registrarme"}/>
        </Form>
    )
}
