import z from "zod";

export const BaseAuthSchema = z.object({
    name: z.string().trim().min(1, {error: "El nombre es obligatorio"}),
    email: z.email({error: "El correo que ingresaste no es válido"}),
    password: z.string().trim().min(8, {error: "La contraseña debe de contener mínimo 8 caracteres"}),
    passwordConfirmation: z.string().trim().min(1, "Debes de confirmar tu contraseña")
})

export const registerSchema = BaseAuthSchema.pick({
    name: true,
    email: true,
    password: true,
    passwordConfirmation: true
}).refine((data) => data.password === data.passwordConfirmation, {
    error: "Las contraseñas deben de ser iguales",
    path: ["passwordConfirmation"]
})

export type RegisterInput = z.infer<typeof registerSchema>