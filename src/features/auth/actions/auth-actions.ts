"use server"

import { ForgotPasswordInput, forgotPasswordSchema, LoginInput, loginSchema, RegisterInput, registerSchema, SetPasswordInput, setPasswordSchema } from "../schemas/authSchema"
import { authService } from "../services/AuthService"

export async function registerAction(input: RegisterInput) {
    //Validación en el servidor
    const data = registerSchema.safeParse(input)
    
    if(!data.success){
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    const response = await authService.register(data.data)
    return response
}

export async function loginAction(input: LoginInput) {
    const data = loginSchema.safeParse(input)
    if(!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    return await authService.login(data.data)
}

export async function forgotPasswordAction(input: ForgotPasswordInput) {
    const data = forgotPasswordSchema.safeParse(input) 
    if(!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    return await authService.requestPasswordReset(data.data)
}

export async function setPasswordAction(input: SetPasswordInput, token: string) {
    const data = setPasswordSchema.safeParse(input)
    if(!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    return await authService.confirmPasswordReset(data.data, token)
}