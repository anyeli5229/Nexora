"use client"
import Link from "next/link";
import { ArrowLeftIcon, HomeIcon } from "@heroicons/react/24/outline";

export default function NotFound() {
    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#09090F] px-6 py-16 text-white">

            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-pink-500/10 blur-[120px]" />
                <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-size-[50px_50px]" />
            </div>

            <section className="relative z-10 mx-auto w-full max-w-2xl text-center">

                <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/20 bg-pink-400/5 px-4 py-2 text-xs font-semibold tracking-widest text-pink-300 uppercase">
                    Error 404
                </span>

                <h1 className="mt-8 text-8xl font-bold tracking-tighter text-white sm:text-9xl">
                    4<span className="text-pink-400">0</span>4
                </h1>

                <h2 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Parece que te perdiste.
                </h2>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-gray-400 sm:text-base">
                    La página que estás buscando no existe o ya no se encuentra disponible.
                    Pero todavía hay muchas cosas por descubrir en Nexora.
                </p>

                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-pink-400 hover:shadow-lg hover:shadow-pink-500/20 sm:w-auto"
                    >
                        <HomeIcon className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                        Ir al inicio
                    </Link>

                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/0.03 px-6 py-3 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white sm:w-auto"
                    >
                        <ArrowLeftIcon className="size-5 transition-transform duration-300 group-hover:-translate-x-1" />
                        Regresar
                    </button>
                </div>

                <p className="mt-16 text-xs tracking-wide text-gray-600">
                    NEXORA <span className="mx-2 text-pink-400">/</span> Conecta. Comparte. Vive.
                </p>
            </section>
        </main>
    )
}