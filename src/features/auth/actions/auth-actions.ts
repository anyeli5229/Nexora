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

    await authService.register(data.data)
}