import Image from "next/image"
import Link from "next/link"
import { UsersIcon } from "@heroicons/react/24/outline"
import { SelectCommunity } from "../types/community.types"

type CommunityCardProps = {
    community: Pick<SelectCommunity, "id" | "image" | "name" | "description"> & {
        membersCount?: number
    }
}

export default function CommunityCard({ community }: CommunityCardProps) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#151522] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:shadow-xl hover:shadow-violet-950/20">
            <Link
                href={`/communities/${community.id}`}
                className="relative block aspect-16/10 overflow-hidden bg-[#202033]"
            >
                {community.image?.trim() ? (
                    <Image
                        src={community.image}
                        alt={community.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-[#292044] via-[#202033] to-[#102D40]">
                        <UsersIcon className="size-14 text-violet-300/40" />
                    </div>
                )}

                <div className="absolute inset-0 bg-linear-to-t from-[#09090F]/70 via-transparent to-transparent opacity-80" />
            </Link>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-violet-300">
                    {community.name}
                </h3>

                <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-gray-400">
                    {community.description}
                </p>

                {community.membersCount !== undefined && (
                    <div className="mt-4 flex items-center gap-2 text-xs text-gray-400">
                        <UsersIcon className="size-4 text-violet-300" />
                        <span>
                            {community.membersCount}{" "}
                            {community.membersCount === 1 ? "miembro" : "miembros"}
                        </span>
                    </div>
                )}

                <div className="mt-5 border-t border-white/[0.07] pt-4">
                    <Link
                        href={`/communities/${community.id}`}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/20 bg-violet-400/10 px-4 py-3 text-sm font-semibold text-violet-300 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-400/15"
                    >
                        Ver comunidad
                    </Link>
                </div>
            </div>
        </article>
    )
}