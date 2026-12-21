"use client"

import dynamic from "next/dynamic"

const Location = dynamic(
    () => import("./Location"),
    {
        ssr: false,
        loading: () => (
            <div className="h-80 animate-pulse rounded-3xl border border-white/[0.07] bg-[#11111B] sm:h-96" />
        )
    }
)

type Props = {
    address: string
    lat: number
    lng: number
    placeName: string
}

export default function EventLocationMap(props: Props) {
    return <Location {...props} />
}
