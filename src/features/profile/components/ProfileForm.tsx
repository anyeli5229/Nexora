"use client"

import { Form, FormError, FormInput, FormLabel, FormSubmit, FormTextArea } from "@/src/shared/components/forms"
import FormDropzone from "@/src/shared/components/forms/FormDropzone"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormProvider, useForm } from "react-hook-form"
import { ProfileInput, ProfileSchema } from "../schemas/profileSchema"
import { User } from "../../auth/types/auth.types"
import { updateProfileAction } from "../actions/profile-actions"
import toast from "react-hot-toast"
import { redirect } from "next/navigation"

type ProfileFormProps = {
    user: User
}

export default function ProfileForm({ user }: ProfileFormProps) {

    const methods = useForm({
        resolver: zodResolver(ProfileSchema),
        mode: "all",
        defaultValues: {
            name: user.name,
            bio: user.bio ?? "",
            image: user.image ?? ""
        }
    })

    const { register, handleSubmit, formState: { errors } } = methods

    const onSubmit = async (data: ProfileInput) => {
        const response = await updateProfileAction(data)
        if (response.success) {
            toast.success(response.success)
            redirect("/dashboard/profile")
        }
        if (response.error) {
            toast.error(response.error)
        }
    }

    return (
        <FormProvider {...methods}>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <FormLabel htmlFor='name'>Nombre:</FormLabel>
                <FormInput
                    id="name"
                    type='text'
                    placeholder='Tu nombre'
                    color="verde"
                    {...register("name")}
                />

                {errors.name && <FormError>{errors.name.message}</FormError>}

                <FormLabel id='bio'>Biografía</FormLabel>
                <FormTextArea
                    id='bio'
                    placeholder='Añade una descripción tuya o biografía'
                    color="verde"
                    {...register("bio")}
                />

                {errors.bio && <FormError>{errors.bio.message}</FormError>}

                <FormLabel>Imagen de perfil</FormLabel>
                <FormDropzone color="verde" />

                <FormSubmit
                    value={'Guardar cambios'}
                    color="verde"
                />
            </Form>
        </FormProvider>
    )
}
