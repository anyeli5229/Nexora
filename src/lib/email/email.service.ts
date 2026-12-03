import { verificationEmailTemplate } from "./templates/verification-email"
import { passwordResetEmailTemplate } from "./templates/password-reset-email"
import type { EmailProvider } from "./providers/email.provider"

export class EmailService {
    constructor(
        private readonly provider: EmailProvider
    ) {}

    async sendVerificationEmail( email: string, url: string, name?: string ): Promise<void> {
        const template = verificationEmailTemplate({
            url,
            name,
        })

        await this.provider.send({
            to: email,
            ...template,
        })
    }

    async sendPasswordResetEmail( email: string, url: string, name?: string ): Promise<void> {
        const template = passwordResetEmailTemplate({
            url,
            name,
        })

        await this.provider.send({
            to: email,
            ...template,
        })
    }
}