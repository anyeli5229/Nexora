import { Form, FormError, FormInput, FormLabel } from "@/src/shared/components/forms"
import { TrashIcon } from "@heroicons/react/24/outline"
import { useCommunityStore } from "../stores/community.store"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { CheckPasswordInput, CheckPasswordSchema } from "../../auth/schemas/authSchema"
import { deleteCommunityAction } from "../actions/community-action"
import toast from "react-hot-toast"
import { redirect } from "next/navigation"

export default function DeleteCommunityForm() {

    const { setOpen, setCommunity, community } = useCommunityStore()

    const { register, formState: { errors }, handleSubmit } = useForm({
        resolver: zodResolver(CheckPasswordSchema),
        mode: "all"
    })

    const onSubmit = async (data: CheckPasswordInput) => {
        if(!community) return

        const {error, success} = await deleteCommunityAction(data, community.id) 
        if(error) {toast.error(error)}
        if(success) {
            toast.success(success)
            setOpen(false)
            setCommunity(null)
            setTimeout(() => {
                redirect("/dashboard/communities")
            }, 1000)
        }
    }

    return (
        <Form onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-2">
                <FormLabel>Confirma con tu contraseña</FormLabel>

                <FormInput
                    type="password"
                    placeholder="Ingresa tu contraseña"
                    {...register("password")}
                />

                {errors.password && <FormError>{errors.password.message}</FormError>}

                <p className="text-xs text-gray-500">
                    Necesitamos verificar tu identidad antes de eliminar la comunidad.
                </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                    type="button"
                    onClick={() => { setOpen(false), setCommunity(null) }}
                    className="rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-gray-300 transition-all duration-200 hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-xl border border-red-400/20 bg-red-500/15 px-5 py-2.5 text-sm font-semibold text-red-400 transition-all duration-200 hover:border-red-400/40 hover:bg-red-500/25 hover:text-red-300 focus:outline-none focus:ring-2 focus:ring-red-400/40 focus:ring-offset-2 focus:ring-offset-[#151522]"
                >
                    <TrashIcon className="size-4" />
                    Eliminar comunidad
                </button>
            </div>
        </Form>
    )
}
