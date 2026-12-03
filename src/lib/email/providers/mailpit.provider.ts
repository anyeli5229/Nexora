import nodemailer from "nodemailer"
import type { Transporter } from "nodemailer"
import type { EmailProvider } from "./email.provider"
import type { SendEmailOptions } from "../email.types"

export class MailpitProvider implements EmailProvider {
    private transporter: Transporter

    constructor() {
        this.transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST ?? "127.0.0.1",
            port: Number(process.env.MAIL_PORT ?? 1025),
            secure: false,
        })
    }

    async send(options: SendEmailOptions): Promise<void> {
        await this.transporter.sendMail({
            from: process.env.MAIL_FROM,
            ...options,
        })
    }
}
