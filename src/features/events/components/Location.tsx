"use client"

import { useEffect, useRef } from "react"
import * as maplibregl from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"

type Props = {
    address: string
    lat: number
    lng: number
    placeName: string
}

function applyNexoraMapTheme(map: maplibregl.Map) {
    const layers = map.getStyle().layers

    if (map.getLayer("background")) {
        map.setPaintProperty(
            "background",
            "background-color",
            "#101522"
        )
    }

    const surfaceColors: Record<string, string> = {
        water: "#14283D",
        park: "#172D2B",
        landuse_residential: "#192333",
        landcover_wood: "#172B29",
        landcover_grass: "#192E2A",
        building: "#202C3D",
    }

    for (const [id, color] of Object.entries(surfaceColors)) {
        if (map.getLayer(id)) {
            map.setPaintProperty(id, "fill-color", color)
        }
    }

    for (const layer of layers) {
        if (layer.type !== "line" || !layer.id.startsWith("road_")) {
            continue
        }

        const id = layer.id

        if (id.includes("casing")) {
            map.setPaintProperty(id, "line-color", "#26364D")
            continue
        }

        let color = "#8196B3"

        if (id.includes("motorway")) {
            color = "#D8B4FE"
        } else if (
            id.includes("trunk_primary") ||
            id.includes("secondary_tertiary")
        ) {
            color = "#C4D2E5"
        } else if (id.includes("service_track")) {
            color = "#71839B"
        } else if (id.includes("path_pedestrian")) {
            color = "#64748B"
        } else if (id.includes("link")) {
            color = "#B9A5E8"
        }

        map.setPaintProperty(id, "line-color", color)
    }

    for (const layer of layers) {
        if (layer.type !== "symbol") continue

        map.setPaintProperty(layer.id, "text-color", "#D6DFEA")
        map.setPaintProperty(layer.id, "text-halo-color", "#101522")
        map.setPaintProperty(layer.id, "text-halo-width", 1.2)
    }
}

export default function Location({
    address,
    lat,
    lng,
    placeName
}: Props) {

    const mapContainer = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!mapContainer.current) return

        maplibregl.setWorkerUrl(
            new URL(
                "maplibre-gl/dist/maplibre-gl-worker.mjs",
                import.meta.url
            ).toString()
        )

        const map = new maplibregl.Map({
            container: mapContainer.current,
            style: "https://tiles.openfreemap.org/styles/liberty",
            center: [lng, lat],
            zoom: 15
        })

        map.addControl(
            new maplibregl.NavigationControl(),
            "top-right"
        )

        map.on("load", () => {
            applyNexoraMapTheme(map)

            const markerElement = document.createElement("div")

            markerElement.innerHTML = `
                <svg width="42" height="50" viewBox="0 0 42 50"
                    xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="markerGradient"
                            x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stop-color="#34D399"/>
                            <stop offset="100%" stop-color="#10B981"/>
                        </linearGradient>
                    </defs>
                    <path
                        d="M21 1C9.4 1 1 9.7 1 20.5C1 33 21 49 21 49C21 49 41 33 41 20.5C41 9.7 32.6 1 21 1Z"
                        fill="url(#markerGradient)"
                        stroke="#6EE7B7"
                        stroke-width="1.5"
                    />
                    <circle cx="21" cy="20" r="7" fill="#FFFFFF"/>
                </svg>
            `

            const popupContent = document.createElement("div")
            const title = document.createElement("strong")
            title.textContent = placeName

            const addressText = document.createElement("div")
            addressText.textContent = address

            popupContent.append(title, addressText)

            new maplibregl.Marker({
                element: markerElement,
                anchor: "bottom"
            })
                .setLngLat([lng, lat])
                .setPopup(
                    new maplibregl.Popup({ offset: 30 }).setDOMContent(
                        popupContent
                    )
                )
                .addTo(map)
        })

        map.on("error", (event) => {
            console.error("MapLibre:", event.error)
        })

        return () => {
            map.remove()
        }

    }, [lat, lng, address, placeName])

    return (
        <div
            ref={mapContainer}
            className="nexora-map h-80 w-full sm:h-96"
        />
    )
}
