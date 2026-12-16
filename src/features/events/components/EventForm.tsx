import { FormError, FormInput, FormLabel, FormTextArea, FormToggle } from "@/shared/components/forms";
import CommunityFormField from "./CommunityFormField";
import CategoryFormField from "./CategoryFormField";
import dynamic from "next/dynamic";
import { useFormContext } from "react-hook-form";
import { EventInput } from "../schemas/eventSchema";

const DinamicLocationPicker = dynamic(() => import("./LocationPicker"), { ssr: false })

export default function EventForm() {

    const { register, watch, formState: { errors }, setValue } = useFormContext<EventInput>()
    
    return (
        <div className="mx-auto w-full max-w-4xl space-y-8">

            <fieldset className="rounded-2xl border border-pink-400/15 bg-[#151522] p-5 transition-colors duration-300 hover:border-pink-400/30 sm:p-8">
                <legend className="mb-5 bg-linear-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text px-2 text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
                    Detalles del evento
                </legend>

                <div className="mt-3 space-y-6">
                    <div className="space-y-2">
                        <FormLabel htmlFor="title">Nombre del evento</FormLabel>
                        <FormInput
                            id="title"
                            type="text"
                            placeholder="Ej. Taller de robótica"
                            color="rosa"
                            {...register("title")}
                        />

                        {errors.title && <FormError>{errors.title.message}</FormError>}
                    </div>

                    <div className="space-y-2">
                        <FormLabel htmlFor="details">Descripción</FormLabel>
                        <FormTextArea
                            id="details"
                            placeholder="Cuéntanos de qué trata tu evento..."
                            color="rosa"
                            {...register("details")}
                        />

                        {errors.details && <FormError>{errors.details.message}</FormError>}
                    </div>

                    <CategoryFormField />
                    <CommunityFormField />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="space-y-2">
                            <FormLabel htmlFor="availableSeats">Cupo disponible</FormLabel>
                            <FormInput
                                type="number"
                                min={1}
                                id="availableSeats"
                                placeholder="Ej. 30"
                                color="rosa"
                                {...register("availableSeats")}
                            />
                            {errors.availableSeats && <FormError>{errors.availableSeats.message}</FormError>}
                        </div>

                        <div className="space-y-2">
                            <FormLabel htmlFor="date">Fecha</FormLabel>
                            <FormInput
                                type="date"
                                id="date"
                                color="rosa"
                                {...register("date")}
                            />
                            {errors.date && <FormError>{errors.date.message}</FormError>}
                        </div>

                        <div className="space-y-2">
                            <FormLabel htmlFor="time">Hora</FormLabel>
                            <FormInput
                                type="time"
                                step={1800}
                                id="time"
                                color="rosa"
                                {...register("time")}
                            />
                            {errors.time && <FormError>{errors.time.message}</FormError>}
                        </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-surface p-4 transition-colors hover:border-pink-400">
                        <div className="space-y-1">
                            <p className="font-medium text-white">Evento virtual</p>
                            <p className="text-sm text-gray-400">
                                Indica si el evento se realizará en línea.
                            </p>
                        </div>

                        <FormToggle
                            id="virtual"
                            name="virtual"
                            aria-label="¿El evento es virtual?"
                        />
                    </div>
                </div>
            </fieldset>

            <fieldset className="rounded-2xl border border-pink-400/15 bg-[#151522] p-5 transition-colors duration-300 hover:border-pink-400/30 sm:p-8">
                <legend className="bg-linear-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text px-2 text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
                    Ubicación
                </legend>

                <div className="space-y-2">
                    <FormLabel htmlFor="place_name">Nombre del lugar</FormLabel>
                    <FormInput
                        id="place_name"
                        type="text"
                        placeholder="Ej. Centro de convenciones"
                        color="rosa"
                        className="mb-7"
                    />
                    <DinamicLocationPicker />
                </div>

            </fieldset>

        </div>
    )
}