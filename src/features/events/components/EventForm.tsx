import { FormError, FormInput, FormLabel, FormTextArea, FormToggle } from "@/shared/components/forms";
import CommunityFormField from "./CommunityFormField";
import CategoryFormField from "./CategoryFormField";
import dynamic from "next/dynamic";
import { useFormContext } from "react-hook-form";
import { EventInput } from "../schemas/eventSchema";
import { categoriesPromiseType, communitiesPromiseType } from "../types/events.types";
import FormDropzone from "@/src/shared/components/forms/FormDropzone";

const DinamicLocationPicker = dynamic(() => import("./LocationPicker"), { ssr: false })

type EventFormProps = {
    communitiesPromise: Promise<communitiesPromiseType[]>
    categoriesPromise: Promise<categoriesPromiseType[]>
    color?: "rosa" | "azul" | "verde" | "violeta"
}

const colorStyles = {
    rosa: {
        border: "border-pink-400/15 hover:border-pink-400/30",
        legend: "from-violet-400 via-fuchsia-400 to-pink-400",
        hover: "hover:border-pink-400",
    },
    azul: {
        border: "border-blue-400/15 hover:border-blue-400/30",
        legend: "from-cyan-400 via-blue-400 to-indigo-400",
        hover: "hover:border-cyan-400",
    },
    verde: {
        border: "border-emerald-400/15 hover:border-emerald-400/30",
        legend: "from-emerald-400 via-green-400 to-teal-400",
        hover: "hover:border-emerald-400",
    },
    violeta: {
        border: "border-violet-400/15 hover:border-violet-400/30",
        legend: "from-violet-400 via-purple-400 to-fuchsia-400",
        hover: "hover:border-violet-400",
    },
}

export default function EventForm({ communitiesPromise, categoriesPromise, color = "azul" }: EventFormProps) {

    const { register, watch, formState: { errors }, setValue } = useFormContext<EventInput>()

    const isVirtual = watch("virtual")
    const styles = colorStyles[color]

    return (
        <div className="mx-auto w-full max-w-4xl space-y-8">

            <fieldset className={`rounded-2xl border bg-[#151522] p-5 transition-colors duration-300 sm:p-8 ${styles.border}`}>
                <legend className={`bg-linear-to-r bg-clip-text px-2 text-2xl font-bold tracking-tight text-transparent sm:text-3xl ${styles.legend}`}>
                    Detalles del evento
                </legend>

                <div className="space-y-6">

                    <div className="space-y-2">
                        <FormLabel htmlFor="title">Nombre del evento</FormLabel>
                        <FormInput
                            id="title"
                            type="text"
                            placeholder="Ej. Taller de robótica"
                            color={color}
                            {...register("title")}
                        />
                        {errors.title && <FormError>{errors.title.message}</FormError>}
                    </div>

                    <div className="space-y-2">
                        <FormLabel htmlFor="details">Descripción</FormLabel>
                        <FormTextArea
                            id="details"
                            placeholder="Cuéntanos de qué trata tu evento..."
                            color={color}
                            {...register("details")}
                        />
                        {errors.details && <FormError>{errors.details.message}</FormError>}
                    </div>

                    <div className="space-y-2">
                        <FormLabel>Imagen del evento</FormLabel>
                        <FormDropzone color={color} />
                    </div>

                    <CategoryFormField categoriesPromise={categoriesPromise} />
                    <CommunityFormField communitiesPromise={communitiesPromise} />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                        <div className="space-y-2">
                            <FormLabel htmlFor="availableSeats">Cupo disponible</FormLabel>
                            <FormInput
                                type="number"
                                min={1}
                                id="availableSeats"
                                placeholder="Ej. 30"
                                color={color}
                                {...register("availableSeats")}
                            />
                            {errors.availableSeats && <FormError>{errors.availableSeats.message}</FormError>}
                        </div>

                        <div className="space-y-2">
                            <FormLabel htmlFor="date">Fecha</FormLabel>
                            <FormInput
                                type="date"
                                id="date"
                                color={color}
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
                                color={color}
                                {...register("time")}
                            />
                            {errors.time && <FormError>{errors.time.message}</FormError>}
                        </div>

                    </div>

                    <div className={`flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-surface p-4 transition-colors ${styles.hover}`}>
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
                            color={color}
                            checked={isVirtual}
                            onChange={(event) => {
                                setValue("virtual", event.target.checked);
                            }}
                        />
                    </div>

                </div>
            </fieldset>

            {!isVirtual && (
                <fieldset className={`rounded-2xl border bg-[#151522] p-5 transition-colors duration-300 sm:p-8 ${styles.border}`}>
                    <legend className={`bg-linear-to-r bg-clip-text px-2 text-2xl font-bold tracking-tight text-transparent sm:text-3xl ${styles.legend}`}>
                        Ubicación
                    </legend>

                    <div className="space-y-2">

                        <FormLabel htmlFor="place_name">Nombre del lugar</FormLabel>
                        <FormInput
                            id="place_name"
                            type="text"
                            placeholder="Ej. Centro de convenciones"
                            color={color}
                            className="mb-7"
                            {...register("location.placeName")}
                        />

                        {"location" in errors && errors.location?.placeName && (
                            <FormError>{errors.location.placeName.message}</FormError>
                        )}

                        <FormLabel htmlFor="adress">Ubicación del evento</FormLabel>
                        <DinamicLocationPicker color={color} />

                    </div>
                </fieldset>
            )}

        </div>
    )
}