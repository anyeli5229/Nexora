import { MailpitProvider } from "./mailpit.provider"
import { ResendProvider } from "./resend.provider"
import type { EmailProvider } from "./email.provider"

export function createEmailProvider(): EmailProvider {
    const provider = process.env.EMAIL_PROVIDER

    switch (provider) {
        case "mailpit"://desarrollo - correos de prueba
            return new MailpitProvider()

        case "resend"://producción - correos a direcciones reales
            return new ResendProvider()

        default:
            throw new Error(
                `Unsupported email provider: ${provider}`
            )
    }
}