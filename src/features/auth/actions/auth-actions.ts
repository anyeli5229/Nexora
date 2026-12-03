"use server"

import { LoginInput, loginSchema, RegisterInput, registerSchema } from "../schemas/authSchema"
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