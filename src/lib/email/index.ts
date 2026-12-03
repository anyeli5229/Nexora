
import "server-only";

import nodemailer from "nodemailer";
import { Resend } from "resend";

import type { SendEmailOptions } from "./types";

export async function sendEmail(options: SendEmailOptions) {
    const provider = process.env.EMAIL_PROVIDER;
    const from = process.env.MAIL_FROM;

    if (!from) {
        throw new Error("MAIL_FROM is not configured");
    }

    switch (provider) {
        case "mailpit": {
            const transporter = nodemailer.createTransport({
                host: process.env.MAIL_HOST ?? "127.0.0.1",
                port: Number(process.env.MAIL_PORT ?? 1025),
                secure: false,
            });

            return transporter.sendMail({
                from,
                ...options,
            });
        }

        case "resend": {
            const apiKey = process.env.RESEND_API_KEY;

            if (!apiKey) {
                throw new Error("RESEND_API_KEY is not configured");
            }

            const resend = new Resend(apiKey);

            const { data, error } = await resend.emails.send({
                from,
                ...options,
            });

            if (error) {
                throw new Error(`Resend error: ${error.message}`);
            }

            return data;
        }

        default:
            throw new Error(
                `Unsupported email provider: ${provider}`
            );
    }
}