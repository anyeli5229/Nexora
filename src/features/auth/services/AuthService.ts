import { auth } from "@/src/lib/auth"
import { ChangePasswordInput, ForgotPasswordInput, LoginInput, RegisterInput, SetPasswordInput } from "../schemas/authSchema"
import { authRepository, IAuthRepository } from "./AuthRepository"
import { headers } from "next/headers"
import { APIError } from "better-auth"
import { checkPassword } from "@/src/shared/utils/auth"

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
                password,
                callbackURL: "/dashboard"
            },
            headers: await headers()
        })

        return {
            error: "",
            success: "Cuenta creada correctamente! Revisa tu correo electrónico"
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
            if (error instanceof APIError) {
                const messages: Record<number, string> = {
                    401: "La contraseña que ingresaste es incorrecta",
                    403: "Tu cuenta aún no ha sido confirmada, por favor revisa tu correo"
                }

                const errorMessage = messages[error.statusCode]
                if (error.message) {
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

    async requestPasswordReset(input: ForgotPasswordInput) {
        const { email } = input
        const user = await this.authRepository.userExists(email)
        if (!user) {
            return {
                error: "El correo electrónico que ingresaste no se encuentra registrado",
                success: ""
            }
        }

        await auth.api.requestPasswordReset({
            body: {
                email,
                redirectTo: `${process.env.BETTER_AUTH_URL}/auth/reset-password`
            }
        })

        return {
            error: "",
            success: "Te hemos enviado un correo con las instrucciones "
        }
    }

    async confirmPasswordReset(input: SetPasswordInput, token: string) {
        const { newPassword } = input
        try {
            await auth.api.resetPassword({
                body: {
                    newPassword,
                    token
                }
            })

            return {
                error: "",
                success: "Contraseña reestablecida correctamente!"
            }

        } catch (error) {
            if (error instanceof APIError) {
                return {
                    error: "El token no es válido o expiró",
                    success: ""
                }
            }
        }

        return {
            error: "",
            success: ""
        }
    }

    async changePassword(input: ChangePasswordInput) {
        const { newPassword, currentPassword, revokeOtherSessions } = input

        const isValid = await checkPassword(currentPassword)
        if (!isValid) {
            return {
                error: "La contraseña que ingresaste no es correcta",
                success: ""
            }
        }

        await auth.api.changePassword({
            body: {
                currentPassword,
                newPassword
            },
            headers: await headers()
        })

        return {
            error: "",
            success: "La contraseña se actualizó correctamente!"
        }
    }
}

export const authService = new AuthService(authRepository)