import type { SendEmailOptions } from "../email.types"

export interface EmailProvider {
    send(options: SendEmailOptions): Promise<void>
}