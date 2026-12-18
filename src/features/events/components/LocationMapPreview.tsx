"use client"

import { useEffect, useRef } from "react"
import * as maplibregl from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"


function applyNexoraMapTheme(map: maplibregl.Map) {
    const layers = map.getStyle().layers

    // Fondo general
    if (map.getLayer("background")) {
        map.setPaintProperty(
            "background",
            "background-color",
            "#101522"
        )
    }

    // Colores de las superficies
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

    // Personalización de calles
    for (const layer of layers) {
        if (layer.type !== "line" || !layer.id.startsWith("road_")) {
            continue
        }

        const id = layer.id

        // Bordes de las calles
        if (id.includes("casing")) {
            map.setPaintProperty(
                id,
                "line-color",
                "#26364D"
            )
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

    // Etiquetas legibles sobre el fondo oscuro
    for (const layer of layers) {
        if (layer.type !== "symbol") continue

        map.setPaintProperty(
            layer.id,
            "text-color",
            "#D6DFEA"
        )

        map.setPaintProperty(
            layer.id,
            "text-halo-color",
            "#101522"
        )

        map.setPaintProperty(
            layer.id,
            "text-halo-width",
            1.2
        )
    }
}

export default function LocationMapPreview() {
    const mapContainer = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!mapContainer.current) return

        // Configurar el Web Worker de MapLibre
        maplibregl.setWorkerUrl(
            new URL(
                "maplibre-gl/dist/maplibre-gl-worker.mjs",
                import.meta.url
            ).toString()
        )

        const map = new maplibregl.Map({
            container: mapContainer.current,
            style: "https://tiles.openfreemap.org/styles/liberty",
            center: [-102.6211667, 22.7795745],
            zoom: 13
        })

        map.on("load", () => {
            applyNexoraMapTheme(map)
        })

        map.addControl(
            new maplibregl.NavigationControl(),
            "top-right"
        )

        return () => {
            map.remove()
        }
    }, [])

    return (
        <div
            ref={mapContainer}
            className="h-96 w-full overflow-hidden rounded-2xl border border-white/10"
        />
    )
}
