
import LoginForm from "@/src/features/auth/components/LoginForm";
import Heading from "@/src/shared/components/typography/Heading";
import { generatePageTitle } from "@/src/shared/utilities/metadata";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: generatePageTitle("Iniciar Sesión"),
}

export default function LoginPage() {
  return (
    <>
      <div className="mb-8 text-center">
        <Heading>Bienvenido de nuevo</Heading>

        <p className="mt-3 text-sm text-muted">
          Inicia sesión y continúa descubriendo experiencias.
        </p>
      </div>

      <LoginForm />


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
          href="/auth/forgot-password"
          className="text-muted hover:text-pink-400 transition-colors"
        >
          ¿Olvidaste tu contraseña?
        </Link>

      </nav>

    </>
  )
}