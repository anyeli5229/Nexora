import z from "zod"

export const GeoCodeSchema = z.object({
    LongLabel: z.string(),
    City: z.string(),
    CntryName: z.string(),
    // InputX: z.number(),
    // InputY: z.number(),
})

const BaseSchema = z.object({
    title: z.string().min(1, { message: "El titulo es obligatorio" }),
    details: z.string().min(50, { message: "Añade más detalles al evento" }),
    image: z.url({ protocol: /^https?$/, hostname: z.regexes.domain, error: 'La imagen es obligatoria' }),
    communityId: z.uuid({ message: "Elige una comunidad" }),
    availableSeats: z
        .string()
        .min(1, { error: "El cupo disponible es obligatorio" })
        .regex(/^\d+$/, { error: "Introduce un número válido" })
        .transform(Number)
        .pipe(
            z.number().int().min(1, {
                error: "El cupo debe ser mayor a 0"
            })
        ),
    date: z.iso.date({ message: "Añade una fecha" }),
    time: z.string().min(1, { message: "La hora es obligatoria" }),
    categoryId: z.uuid({ message: "Elige una categoría" }),
})

const EventLocationSchema = z.object({
    placeName: z.string().min(1, { message: "El nombre del lugar es obligatorio" }),
    address: z.string().min(1, { message: "La dirección lugar es obligatoria" }),
    city: z.string().min(1, { message: "La ciudad es obligatoria" }),
    country: z.string().min(1, { message: "El país es obligatorio" }),
    lat: z.number({ error: 'Ubicación no válida' }).min(-180, { error: 'Ubicación no válida' }).max(90, { error: 'Ubicación no válida' }),
    lng: z.number({ error: 'Ubicación no válida' }).min(-180, { error: 'Ubicación no válida' }).max(90, { error: 'Ubicación no válida' })
})

const VirtualEventSchema = BaseSchema.extend({
    virtual: z.literal(true),
})

const PhysicalEventSchema = BaseSchema.extend({
    virtual: z.literal(false),
    location: EventLocationSchema,
})

export const EventSchema = z.discriminatedUnion("virtual", [
    VirtualEventSchema,
    PhysicalEventSchema,
])

export type EventInput = z.input<typeof EventSchema>
export type EventOutput = z.output<typeof EventSchema>