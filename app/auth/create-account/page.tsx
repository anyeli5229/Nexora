import RegisterForm from "@/src/features/auth/components/RegisterForm";
import Heading from "@/src/shared/components/typography/Heading";
import { generatePageTitle } from "@/src/shared/utilities/metadata";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: generatePageTitle("Crear Cuenta")
}

export default function RegisterPage() {
  return (
    <>
      <div className="mb-8 text-center">
        <Heading color="rosa">Únete a Nexora</Heading>

        <p className="mt-3 text-sm text-muted">
          Crea tu cuenta y comienza a descubrir eventos, conectar con personas y encontrar tu espacio.
        </p>
      </div>

      <RegisterForm />


      <nav className="mt-8 flex flex-col items-center gap-4 text-sm">

        <p className="text-muted">
          ¿Ya tienes una cuenta?
          {" "}
          <Link
            href="/auth/login"
            className="font-semibold text-cyan-400 hover:text-violet-400 transition-colors"
          >
            Inicia Sesión
          </Link>
        </p>

        <Link
          href="/auth/forgot-password"
          className="text-muted hover:text-pink-400 transition-colors"
        >
          ¿Olvidaste tu contraseña?
        </Link>

      </nav>

    </>
  )
}