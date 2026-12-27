"use server"

import { getClientIp } from "@/src/shared/utils/ip"
import { ForgotPasswordInput, forgotPasswordSchema, LoginInput, loginSchema, RegisterInput, registerSchema, SetPasswordInput, setPasswordSchema } from "../schemas/authSchema"
import { authService } from "../services/AuthService"
import { rateLimit } from "@/src/lib/limiter"
import { getMinutesDiffFromNow } from "@/src/shared/utils/date"

export async function registerAction(input: RegisterInput) {
    
    const ip = await getClientIp()
    const { success, reset } = await rateLimit.limit(ip)
    if (!success) {
        return {
            success: "",
            error: `Haz alcanzado el límite de intentos, vuelve a intentarlo en: ${getMinutesDiffFromNow(reset)} minutos`
        }
    }
    //Validación en el servidor
    const data = registerSchema.safeParse(input)

    if (!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    const response = await authService.register(data.data)
    return response
}

export async function loginAction(input: LoginInput) {
    const ip = await getClientIp()
    const { success, reset } = await rateLimit.limit(ip)
    if (!success) {
        return {
            success: "",
            error: `Haz alcanzado el límite de intentos, vuelve a intentarlo en: ${getMinutesDiffFromNow(reset)} minutos`
        }
    }

    const data = loginSchema.safeParse(input)
    if (!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    return await authService.login(data.data)
}

export async function forgotPasswordAction(input: ForgotPasswordInput) {
    const ip = await getClientIp()
    const { success, reset } = await rateLimit.limit(ip)
    if (!success) {
        return {
            success: "",
            error: `Haz alcanzado el límite de intentos, vuelve a intentarlo en: ${getMinutesDiffFromNow(reset)} minutos`
        }
    }

    const data = forgotPasswordSchema.safeParse(input)
    if (!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    return await authService.requestPasswordReset(data.data)
}

export async function setPasswordAction(input: SetPasswordInput, token: string) {
    const data = setPasswordSchema.safeParse(input)
    if (!data.success) {
        return {
            error: "Hubo un error",
            success: ""
        }
    }

    return await authService.confirmPasswordReset(data.data, token)
}