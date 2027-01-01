import FeaturedCommunities from "@/src/features/communities/components/FeaturedCommunities"
import CategoryList from "@/src/features/events/components/CategoryList"
import UpcomingEvents from "@/src/features/events/components/UpcomingEvents"
import Hero from "@/src/shared/components/ui/Hero"
import { generatePageTitle } from "@/src/shared/utils/metadata"
import { UsersIcon, CalendarDaysIcon, BoltIcon } from "@heroicons/react/24/outline"
import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
    title: generatePageTitle("Inicio")
}

export default function Home() {
    return (
        <main className="bg-[#09090F]">

            <Hero />

            <UpcomingEvents />

            <FeaturedCommunities/>

            <CategoryList/>

            <section className="relative overflow-hidden border-t border-white/6 bg-[#0D0D16] px-5 py-20 sm:px-8 lg:py-24">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 max-w-2xl">
                        <span className="text-xs font-bold tracking-[0.2em] text-violet-300">
                            HAY UN LUGAR PARA TI
                        </span>

                        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Mucho más que asistir a un evento.
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
                            Nexora te acerca a personas, ideas y experiencias.
                            Encuentra tu espacio y empieza a formar parte de algo.
                        </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">

                        <Link
                            href="/communities"
                            className="group relative overflow-hidden rounded-3xl border border-cyan-400/15 bg-[#151522] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/35 hover:shadow-xl hover:shadow-cyan-950/20 sm:p-9"
                        >
                            <div className="pointer-events-none absolute -right-12 -top-16 size-56 rounded-full bg-cyan-400/5 blur-3xl transition-colors group-hover:bg-cyan-400/10" />

                            <div className="relative">
                                <div className="flex size-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                                    <UsersIcon className="size-6 text-cyan-300" />
                                </div>

                                <h3 className="mt-7 text-2xl font-bold text-white">
                                    Comunidades
                                </h3>

                                <p className="mt-3 max-w-sm text-sm leading-7 text-gray-400">
                                    Conoce personas que comparten tus intereses.
                                    Participa en conversaciones y construye conexiones.
                                </p>

                                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-cyan-300">
                                    Explorar comunidades
                                </div>
                            </div>
                        </Link>

                        <Link
                            href="/events"
                            className="group relative overflow-hidden rounded-3xl border border-pink-400/15 bg-[#151522] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-pink-400/35 hover:shadow-xl hover:shadow-pink-950/20 sm:p-9"
                        >
                            <div className="pointer-events-none absolute -right-12 -top-16 size-56 rounded-full bg-pink-400/5 blur-3xl transition-colors group-hover:bg-pink-400/10" />

                            <div className="relative">
                                <div className="flex size-12 items-center justify-center rounded-2xl border border-pink-400/20 bg-pink-400/10">
                                    <CalendarDaysIcon className="size-6 text-pink-300" />
                                </div>

                                <h3 className="mt-7 text-2xl font-bold text-white">
                                    Eventos
                                </h3>

                                <p className="mt-3 max-w-sm text-sm leading-7 text-gray-400">
                                    Descubre actividades, talleres y encuentros.
                                    Siempre hay algo nuevo por experimentar.
                                </p>

                                <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-pink-300">
                                    Descubrir eventos
                                </div>
                            </div>
                        </Link>

                    </div>
                </div>
            </section>


        </main>
    )
}
