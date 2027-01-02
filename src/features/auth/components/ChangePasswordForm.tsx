"use client"

import { Form, FormLabel, FormInput, FormSubmit, FormError } from "@/src/shared/components/forms"
import Heading from "@/src/shared/components/typography/Heading"
import { ComputerDesktopIcon } from "@heroicons/react/24/outline"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { ChangePasswordInput, ChangePasswordSchema } from "../schemas/authSchema"
import { ChangePasswordAction } from "../actions/auth-actions"
import toast from "react-hot-toast"

export default function ChangePasswordForm() {

    const { register, handleSubmit, formState: { errors }, reset } = useForm({
        resolver: zodResolver(ChangePasswordSchema),
        mode: "all"
    })

    const onSubmit = async (data: ChangePasswordInput) => {
        const { error, success } = await ChangePasswordAction(data)
        if (error) {
            toast.error(error)
        }

        if (success) {
            toast.success(success)
            reset()
        }
    }


    return (
        <section className="mx-auto mt-8 w-full max-w-3xl">
            <Heading level={2} className="mt-0">
                Cambiar contraseña
            </Heading>
            <p className="mt-1 text-sm text-gray-400">
                Actualiza tu contraseña para mantener tu cuenta segura.
            </p>


            <Form onSubmit={handleSubmit(onSubmit)}>

                <div className="rounded-2xl border border-white/10 bg-[#11111B] p-5 shadow-xl shadow-black/10 sm:p-8">

                    <div className="mb-6">
                        <FormLabel htmlFor="currentPassword">
                            Contraseña actual
                        </FormLabel>
                        <FormInput
                            id="currentPassword"
                            type="password"
                            placeholder="Ingresa tu contraseña actual"
                            {...register("currentPassword")}
                        />

                        {errors.currentPassword && <FormError>{errors.currentPassword.message}</FormError>}
                    </div>

                    <div className="mb-6">
                        <div className="mb-2">
                            <FormLabel htmlFor="newPassword">
                                Nueva contraseña
                            </FormLabel>
                        </div>
                        <FormInput
                            id="newPassword"
                            type="password"
                            placeholder="Escribe tu nueva contraseña"
                            {...register("newPassword")}
                        />

                        {errors.newPassword && <FormError>{errors.newPassword.message}</FormError>}
                    </div>

                    <div>
                        <FormLabel htmlFor="passwordConfirmation">
                            Confirmar nueva contraseña
                        </FormLabel>
                        <FormInput
                            id="passwordConfirmation"
                            type="password"
                            placeholder="Repite tu nueva contraseña"
                            {...register("passwordConfirmation")}
                        />

                        {errors.passwordConfirmation && <FormError>{errors.passwordConfirmation.message}</FormError>}
                    </div>

                    <div className="mt-8 rounded-xl border border-white/10 bg-[#191925] p-4 sm:p-5">
                        <div className="flex items-center justify-between gap-3">

                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10">
                                <ComputerDesktopIcon className="size-5 text-violet-400" />
                            </div>

                            <div className="min-w-0">
                                <label
                                    htmlFor="revokeOtherSessions"
                                    className="block cursor-pointer text-sm font-medium text-gray-200"
                                >
                                    Cerrar sesión en otros dispositivos
                                </label>

                                <p className="mt-1 text-xs leading-5 text-gray-400">
                                    Cierra las sesiones de tu cuenta en todos los demás dispositivos.
                                </p>
                            </div>

                            <div className="flex shrink-0 items-center justify-center">
                                <FormInput
                                    id="revokeOtherSessions"
                                    type="checkbox"
                                    className="size-5 cursor-pointer accent-pink-500"
                                    {...register("revokeOtherSessions")}
                                />

                                {errors.revokeOtherSessions && <FormError>{errors.revokeOtherSessions.message}</FormError>}
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 border-t border-white/10 pt-6">
                        <FormSubmit value="Actualizar contraseña" />
                    </div>

                </div>
            </Form>

        </section>
    )
}
