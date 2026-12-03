interface PasswordResetEmailProps {
    url: string;
    name?: string;
}

export function passwordResetEmailTemplate({ url, name }: PasswordResetEmailProps) {
    const greeting = name
        ? `¡Hola, ${name}!`
        : "¡Hola!";

    return {
        subject: "Restablece tu contraseña | NEXORA",

        html: `
            <!DOCTYPE html>
            <html lang="es">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Restablecer contraseña | NEXORA</title>
                </head>

                <body>
                    <div style="
                        background-color: #09090F;
                        padding: 40px 20px;
                        font-family: Arial, sans-serif;
                        color: #F4F4F8;
                    ">
                        <div style="
                            max-width: 520px;
                            margin: 0 auto;
                            padding: 40px;
                            background-color: #151522;
                            border-radius: 16px;
                            text-align: center;
                        ">
                            <h1 style="
                                color: #A78BFA;
                                font-size: 32px;
                            ">
                                NEXORA
                            </h1>

                            <h2>${greeting}</h2>

                            <p style="color: #A1A1B5;">
                                Recibimos una solicitud para
                                restablecer la contraseña de tu cuenta.
                            </p>

                            <a
                                href="${url}"
                                style="
                                    display: inline-block;
                                    margin-top: 24px;
                                    padding: 14px 28px;
                                    background-color: #8B5CF6;
                                    color: #FFFFFF;
                                    text-decoration: none;
                                    border-radius: 8px;
                                    font-weight: bold;
                                "
                            >
                                Restablecer contraseña
                            </a>

                            <p style="
                                margin-top: 32px;
                                color: #A1A1B5;
                                font-size: 12px;
                            ">
                                Si no solicitaste este cambio,
                                puedes ignorar este mensaje.
                                Tu contraseña seguirá siendo la misma.
                            </p>
                        </div>
                    </div>
                </body>
            </html>
        `,

        text: `
            ${greeting}

            Recibimos una solicitud para restablecer
            la contraseña de tu cuenta NEXORA.

            Utiliza el siguiente enlace:

            ${url}

            Si no solicitaste este cambio,
            puedes ignorar este mensaje.
        `,
    }
}