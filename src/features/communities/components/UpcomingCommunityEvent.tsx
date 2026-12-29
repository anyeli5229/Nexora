import { CalendarDaysIcon, ArrowRightIcon } from "@heroicons/react/24/outline"
import { communityService } from "../services/CommunityService"
import EventCard from "../../events/components/EventCard"

type UpcomingCommunityEventProps = {
    communityId: string
}

export default async function UpcomingCommunityEvent({ communityId }: UpcomingCommunityEventProps) {
    const events = await communityService.getEventsByCommunityId(communityId)

    return (
        <section
            className="animate-fade-up space-y-6"
            style={{ animationDelay: "200ms" }}
        >

            <div className="flex items-center justify-center gap-4 mb-7">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
                    <CalendarDaysIcon className="size-6 text-cyan-300" />
                </div>

                <div className="text-center">
                    <h2 className="text-xl font-bold text-white sm:text-2xl">
                        Próximas conexiones
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Descubre los próximos eventos de la comunidad.
                    </p>
                </div>
            </div>

            {events.length ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {events.map((event) => (
                        <EventCard
                            key={event.id}
                            event={event}
                        />
                    ))}
                </div>
            ) : (
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-[#1C1B30] via-[#171725] to-[#142331] px-6 py-12 text-center sm:px-12">

                    <p className="text-xs font-bold tracking-[0.18em] text-cyan-300/80">
                        EVENTOS
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                        Algo nuevo está por comenzar.
                    </h3>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-400">
                        Aquí aparecerán los eventos y experiencias organizados por esta comunidad.
                        ¡Vuelve pronto para descubrirlos!
                    </p>
                </div>
            )}
        </section>
    )
}