import { auth } from "@/src/lib/auth"
import { RegisterInput } from "../schemas/authSchema"
import { success } from "zod"

class AuthService {

    async register(credentials: RegisterInput) {
        const { name, email, password } = credentials

        //Registro
        await auth.api.signUpEmail({
            body: {
                name,
                email,
                password
            }
        })

        return {
            error: "",
            success: "Cuenta creada correctamente!"
        }
    }
}

export const authService = new AuthService()