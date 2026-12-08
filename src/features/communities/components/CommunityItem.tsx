import Image from "next/image";
import Link from "next/link";
import { CommunityWithPermission } from "../types/community.types";
import CommunityDropdownMenu from "./CommunityDropdownMenu";

type CommunityItemProps = {
    community: CommunityWithPermission;
}

export default function CommunityItem({ community }: CommunityItemProps) {
    const { data, context } = community

    const href = `/dashboard/communities/${data.id}`

    return (
        <li className="group overflow-hidden rounded-2xl border border-white/10 bg-[#151522]/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-[#1A1A2A] hover:shadow-xl hover:shadow-cyan-950/20">

            <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-5">

                <Link
                    href={href}
                    className="relative h-44 w-full shrink-0 overflow-hidden rounded-xl bg-[#222234] sm:h-28 sm:w-28"
                >
                    {data.image ? (
                        <Image
                            src={data.image}
                            alt={`Imagen de ${data.name}`}
                            fill
                            sizes="(max-width: 640px) 100vw, 112px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-cyan-500/20 to-cyan-500/20">
                            <span className="text-4xl font-bold text-cyan-300">
                                {data.name.charAt(0).toUpperCase()}
                            </span>
                        </div>
                    )}
                </Link>

                <div className="min-w-0 flex-1">
                    <Link
                        href={href}
                        className="inline-block text-lg font-semibold text-[#F4F4F8] transition-colors hover:text-cyan-300"
                    >
                        {data.name}
                    </Link>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-400">
                        {data.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-gray-500">
                            {context.isAdmin
                                ? "Administrador"
                                : context.isMember
                                    ? "Miembro"
                                    : "Comunidad"}
                        </span>
                    </div>
                </div>

                <div className="flex shrink-0 items-center justify-end border-t border-white/5 pt-3 sm:border-0 sm:pt-0">
                    {community.context.isAdmin && <CommunityDropdownMenu community={community.data} />}
                </div>

            </div>
        </li>
    )
}