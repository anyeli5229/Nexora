import { Metadata } from "next";
import Heading from "@/src/shared/components/typography/Heading";
import { generatePageTitle } from "@/src/shared/utilities/metadata";
import ForgotPasswordForm from "@/src/features/auth/components/ForgotPasswordForm";
import Link from "next/link";

export const metadata: Metadata = {
    title: generatePageTitle("Reestablecer contraseña")
}

export default function ForgotPasswordPage() {
    return (
        <>
            <div className="mb-8 text-center">
                <Heading color="violeta">¿Olvidaste tu contraseña?</Heading>

                <p className="mt-3 text-sm text-muted">
                    No te preocupes. Ingresa el correo electrónico asociado a tu cuenta y te ayudaremos a recuperar el acceso.
                </p>
            </div>

            <ForgotPasswordForm />


            <nav className="mt-8 flex flex-col items-center gap-4 text-sm">

                <p className="text-muted">
                    ¿Aún no tienes una cuenta?
                    {" "}
                    <Link
                        href="/auth/create-account"
                        className="font-semibold text-cyan-400 hover:text-violet-400 transition-colors"
                    >
                        Crear cuenta
                    </Link>
                </p>

                <Link
                    href="/auth/login"
                    className="text-muted hover:text-pink-400 transition-colors"
                >
                    ¿Ya tienes una cuenta?
                </Link>

            </nav>

        </>
    )
}
