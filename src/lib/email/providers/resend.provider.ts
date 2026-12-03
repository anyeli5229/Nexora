import { Resend } from "resend"

import type { EmailProvider } from "./email.provider"
import type { SendEmailOptions } from "../email.types"

export class ResendProvider implements EmailProvider {
    private resend: Resend

    constructor() {
        const apiKey = process.env.RESEND_API_KEY

        if (!apiKey) {
            throw new Error("RESEND_API_KEY is not configured")
        }

        this.resend = new Resend(apiKey)
    }

    async send(options: SendEmailOptions): Promise<void> {
        const { error } = await this.resend.emails.send({
            from: process.env.MAIL_FROM!,
            ...options,
        })

        if (error) {
            throw new Error(`Resend error: ${error.message}`)
        }
    }
}