
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2"
import { nextCookies } from "better-auth/next-js"
import { db } from "../db"
import * as schema from "../db/schemas/auth"

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema,
        usePlural: true
    }),
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true
    },
    plugins: [nextCookies()]
})
