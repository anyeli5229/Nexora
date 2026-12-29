
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2"
import { nextCookies } from "better-auth/next-js"
import { db } from "../db"
import * as schema from "../db/schemas/auth"
import { emailService } from "./email"

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema,
        usePlural: true
    }),
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
        sendResetPassword: async ({ user, url }) => {
            void emailService.sendPasswordResetEmail( user.email, url, user.name
            ).catch((error) => {
                console.log("Failed to send password reset email:", error)
            })
        }
    },

    emailVerification: {
        sendOnSignUp: true,//cuando se crea la cuenta
        sendOnSignIn: true,//si el usuario intenta entrar sin verificar se manda el email
        autoSignInAfterVerification: true,

        sendVerificationEmail: async({user, url}) => {
            void emailService.sendVerificationEmail(user.email, url, user.name)
            .catch((error) => {
                console.log("Failed to send verification email:", error)
            })
        }
    },
    user: {
        additionalFields: {
            bio: {
                type: "string",
                required: false
            }
        }
    },
    plugins: [nextCookies()]
})
