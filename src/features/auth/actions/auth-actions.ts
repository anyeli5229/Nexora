"use server"

import { RegisterInput, registerSchema } from "../schemas/authSchema"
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