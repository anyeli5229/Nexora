import Image from "next/image";
import Link from "next/link";
import { CalendarDaysIcon, MapPinIcon, VideoCameraIcon } from "@heroicons/react/24/outline";
import { eventService } from "../services/EventService";
import { SelectCategory } from "../types/events.types";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import EventCard from "./EventCard";

type CategoryEventsProps = {
    categoryId: SelectCategory["id"]
}

export default async function CategoryEvents({ categoryId }: CategoryEventsProps) {
    const events = await eventService.findEventByCategoryId(categoryId)

    return (
        <>
            {events.length ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {events.map((event) => (
                        <EventCard key={event.id} event={event}/>
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-white/10 bg-[#11111B] px-6 py-16 text-center">

                    <h3 className="mt-4 text-lg font-semibold text-white">
                        Aún no hay eventos
                    </h3 >

                    <p className="mx-auto mt-2 max-w-md text-sm text-gray-400">
                        Todavía no hay eventos publicados en esta categoría. ¡Vuelve pronto
                        para descubrir nuevas experiencias!
                    </p>
                </div >
            )
            }

        </>
    )
}