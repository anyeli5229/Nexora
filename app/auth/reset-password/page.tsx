import { Metadata } from "next";
import Heading from "@/src/shared/components/typography/Heading";
import { generatePageTitle } from "@/src/shared/utils/metadata";
import Link from "next/link";
import SetPasswordForm from "@/src/features/auth/components/SetPasswordForm";
import { Suspense } from "react";
import Spinner from "@/src/shared/components/ui/Spinner";

export const metadata: Metadata = {
    title: generatePageTitle("Cambiar contraseña")
}

export default function ResetPasswordPage() {
    return (
        <>
            <div className="mb-8 text-center">
                <Heading color="verde">Nueva contraseña</Heading>

                <p className="mt-3 text-sm text-muted">
                    Ingresa una nueva contraseña para recuperar el acceso a tu cuenta.
                </p>
            </div>

            <Suspense
                fallback={
                    <div className="flex justify-center py-8">
                        <Spinner color="verde" size="lg" />
                    </div>
                }
            >
                <SetPasswordForm />
            </Suspense>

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