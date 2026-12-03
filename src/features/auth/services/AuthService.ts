import { auth } from "@/src/lib/auth"
import { LoginInput, RegisterInput } from "../schemas/authSchema"
import { authRepository, IAuthRepository } from "./AuthRepository"
import { headers } from "next/headers"
import { APIError } from "better-auth"

class AuthService {

    constructor(
        private authRepository: IAuthRepository
    ) { }

    async register(credentials: RegisterInput) {
        const { name, email, password } = credentials

        const user = await this.authRepository.userExists(email)
        if (user) {
            return {
                error: "El correo electrónico que ingresaste ya se encuentra registrado",
                success: ""
            }
        }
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

    async login(credentials: LoginInput) {
        const { email, password } = credentials

        const user = await this.authRepository.userExists(email)
        if (!user) {
            return {
                error: "El correo electrónico que ingresaste no se encuentra registrado",
                success: ""
            }
        }

        try {
            await auth.api.signInEmail({
                body: {
                    email,
                    password,
                    callbackURL: "/dashboard"
                },
                headers: await headers()
            })
            return {
                error: "",
                success: "Sesión iniciada correctamente!"
            }
        } catch (error) {
            if(error instanceof APIError) {
                const messages : Record<number, string> = {
                    401: "La contraseña que ingresaste es incorrecta",
                    403: "Tu cuenta aún no ha sido confirmada, por favor revisa tu correo"
                }

                const errorMessage = messages[error.statusCode]
                if(error.message){
                    return {
                        error: errorMessage,
                        success: ""
                    }
                }
            }
        }

        return {
            error: "",
            success: ""
        }
    }
}

export const authService = new AuthService(authRepository)