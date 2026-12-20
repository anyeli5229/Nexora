"use client"

import { ArrowPathIcon, ExclamationTriangleIcon, HomeIcon } from "@heroicons/react/24/outline"
import Link from "next/link"

type ErrorPageProps = {
    error: Error & { digest?: string }
    reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090F] px-6 py-16 text-white">

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
                <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-pink-500/10 blur-[120px]" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-size-[50px_50px]" />
            </div>

            <section className="relative z-10 mx-auto w-full max-w-2xl text-center">

                <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-red-400/20 bg-red-400/10 text-red-400">
                    <ExclamationTriangleIcon className="size-8" />
                </div>

                <span className="mt-7 inline-flex rounded-full border border-red-400/20 bg-red-400/5 px-4 py-2 text-xs font-semibold tracking-widest text-red-300 uppercase">
                    Algo salió mal
                </span>

                <h1 className="mt-7 text-4xl font-bold tracking-tight sm:text-5xl">
                    ¡Ups! Algo no salió como esperábamos.
                </h1>

                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
                    Ocurrió un problema inesperado al intentar cargar esta página.
                    No te preocupes, puedes intentarlo nuevamente.
                </p>

                {error.digest && (
                    <p className="mt-5 text-xs text-gray-600">
                        Código de referencia: {error.digest}
                    </p>
                )}

                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={reset}
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-pink-400 hover:shadow-lg hover:shadow-pink-500/20 sm:w-auto"
                    >
                        <ArrowPathIcon className="size-5 transition-transform duration-500 group-hover:rotate-180" />
                        Intentar nuevamente
                    </button>

                    <Link
                        href="/dashboard"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/0.03 px-6 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white sm:w-auto"
                    >
                        <HomeIcon className="size-5" />
                        Ir al inicio
                    </Link>
                </div>

                <p className="mt-16 text-xs tracking-wide text-gray-600">
                    NEXORA <span className="mx-2 text-pink-400">/</span> Conecta. Comparte. Vive.
                </p>
            </section>
        </main>
    )
}