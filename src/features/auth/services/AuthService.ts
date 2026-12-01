import { auth } from "@/src/lib/auth"
import { RegisterInput } from "../schemas/authSchema"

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
    }
}

export const authService = new AuthService()