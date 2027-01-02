import z from "zod";

export const BaseAuthSchema = z.object({
    name: z.string().trim().min(1, {error: "El nombre es obligatorio"}),
    email: z.email({error: "El correo que ingresaste no es válido"}),
    password: z.string().trim().min(8, {error: "La contraseña debe de contener mínimo 8 caracteres"}),
    passwordConfirmation: z.string().trim().min(1, "Debes de confirmar tu contraseña"),
    newPassword: z.string().trim().min(8, {error: "La contraseña debe de contener mínimo 8 caracteres"}),
    currentPassword: z.string().trim().min(1, {error: "La contraseña es obligatoria"}),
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

export const loginSchema = BaseAuthSchema.pick({
    email: true
}).extend({
    password: z.string().trim().min(1, "La contraseña no puede ir vacía")
})

export const forgotPasswordSchema = BaseAuthSchema.pick({
    email: true
})

export const setPasswordSchema = BaseAuthSchema.pick({
    newPassword: true,
    passwordConfirmation: true
}).refine((data) => data.newPassword === data.passwordConfirmation, {
    error: "Las constraseñas no son iguales",
    path: ["passwordConfirmation"]
})

export const CheckPasswordSchema = z.object({
    password: z.string().min(1, "Debes confirmar que eres tú")
})

export const ChangePasswordSchema = BaseAuthSchema.pick({
    currentPassword: true,
    newPassword: true,
    passwordConfirmation: true
}).extend({
    revokeOtherSessions: z.boolean()
}).refine(data => data.newPassword === data.passwordConfirmation, {
    error: "Las contraseñas no coinciden",
    path: ["passwordConfirmation"]
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>
export type SetPasswordInput = z.infer<typeof setPasswordSchema>
export type CheckPasswordInput = z.infer<typeof CheckPasswordSchema>
export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>