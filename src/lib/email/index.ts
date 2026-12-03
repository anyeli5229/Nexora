import "server-only"
import { createEmailProvider } from "./providers/email.factory"
import { EmailService } from "./email.service"

const emailProvider = createEmailProvider()

export const emailService = new EmailService(emailProvider)