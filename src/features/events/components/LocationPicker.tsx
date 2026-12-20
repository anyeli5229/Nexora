"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import * as maplibregl from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"
import { MapPinIcon, ArrowsPointingOutIcon } from "@heroicons/react/24/outline"
import { FormError, FormInput, FormLabel } from "@/src/shared/components/forms"
import { useFormContext } from "react-hook-form"
import { EventInput, GeoCodeSchema } from "../schemas/eventSchema"

const ZOOM = 13

const INITIAL_COORDINATES: [number, number] = [
    22.7795745,
    -102.6211667,
]

type LocationPickerColor = "rosa" | "azul" | "verde" | "violeta"

type LocationPickerProps = {
    color?: LocationPickerColor
}

const colorStyles: Record<
    LocationPickerColor,
    {
        border: string
        panel: string
        icon: string
        markerStart: string
        markerEnd: string
        markerStroke: string
    }
> = {
    rosa: {
        border: "hover:border-pink-400/30",
        panel: "border-pink-400/15 bg-linear-to-r from-violet-500/5 to-pink-500/5",
        icon: "text-pink-400",
        markerStart: "#8B5CF6",
        markerEnd: "#EC4899",
        markerStroke: "#F9A8D4",
    },
    azul: {
        border: "hover:border-blue-400/30",
        panel: "border-blue-400/15 bg-linear-to-r from-cyan-500/5 to-blue-500/5",
        icon: "text-blue-400",
        markerStart: "#06B6D4",
        markerEnd: "#3B82F6",
        markerStroke: "#93C5FD",
    },
    verde: {
        border: "hover:border-emerald-400/30",
        panel: "border-emerald-400/15 bg-linear-to-r from-teal-500/5 to-emerald-500/5",
        icon: "text-emerald-400",
        markerStart: "#34D399",
        markerEnd: "#10B981",
        markerStroke: "#6EE7B7",
    },
    violeta: {
        border: "hover:border-violet-400/30",
        panel: "border-violet-400/15 bg-linear-to-r from-violet-500/5 to-purple-500/5",
        icon: "text-violet-400",
        markerStart: "#A78BFA",
        markerEnd: "#7C3AED",
        markerStroke: "#C4B5FD",
    },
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

export default function LocationPicker({ color = "azul" }: LocationPickerProps) {
    const { register, getValues, setValue, formState: { errors } } = useFormContext<EventInput>()

    const styles = colorStyles[color]

    const mapContainer = useRef<HTMLDivElement>(null)
    const markerRef = useRef<maplibregl.Marker | null>(null)

    const initialCoordinates = useRef<[number, number]>([
        getValues("location.lat") ?? INITIAL_COORDINATES[0],
        getValues("location.lng") ?? INITIAL_COORDINATES[1],
    ])

    const [address, setAddress] = useState(
        getValues("location.address") || ""
    )

    const [loadingAddress, setLoadingAddress] = useState(false)

    const reverseGeocoding = useCallback(
        async (position: [number, number]) => {
            try {
                setLoadingAddress(true)

                const params = new URLSearchParams({
                    f: "json",
                    langCode: "ES",
                    location: `${position[1]},${position[0]}`,
                })

                const response = await fetch(
                    `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/reverseGeocode?${params}`
                )

                if (!response.ok) {
                    throw new Error("No se pudo obtener la dirección")
                }

                const data = await response.json()
                const location = GeoCodeSchema.parse(data.address)

                const selectedAddress =
                    location.LongLabel ?? "Dirección no encontrada"

                setAddress(selectedAddress)

                setValue("location.address", selectedAddress, {
                    shouldDirty: true,
                    shouldValidate: true,
                })

                setValue("location.lat", position[0], {
                    shouldDirty: true,
                    shouldValidate: true,
                })

                setValue("location.lng", position[1], {
                    shouldDirty: true,
                    shouldValidate: true,
                })

                setValue("location.city", location.City, {
                    shouldDirty: true,
                    shouldValidate: true,
                })

                setValue("location.country", location.CntryName, {
                    shouldDirty: true,
                    shouldValidate: true,
                })

            } catch (error) {
                console.error("Error al obtener dirección:", error)
                setAddress("No se pudo obtener la dirección")
            } finally {
                setLoadingAddress(false)
            }
        },
        [setValue]
    )

    // Inicializar mapa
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
            center: [
                initialCoordinates.current[1],
                initialCoordinates.current[0],
            ],
            zoom: ZOOM
        })

        map.addControl(
            new maplibregl.NavigationControl(),
            "top-right"
        )

        map.on("load", () => {
            applyNexoraMapTheme(map)

            const markerElement = document.createElement("div")
            markerElement.className = "nexora-map-marker"

            markerElement.innerHTML = `
                <svg width="42" height="50" viewBox="0 0 42 50"
                    xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="markerGradient"
                            x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stop-color="${styles.markerStart}"/>
                            <stop offset="100%" stop-color="${styles.markerEnd}"/>
                        </linearGradient>
                    </defs>
                    <path
                        d="M21 1C9.4 1 1 9.7 1 20.5C1 33 21 49 21 49C21 49 41 33 41 20.5C41 9.7 32.6 1 21 1Z"
                        fill="url(#markerGradient)"
                        stroke="${styles.markerStroke}"
                        stroke-width="1.5"
                    />
                    <circle cx="21" cy="20" r="7" fill="#FFFFFF"/>
                </svg>
            `

            const marker = new maplibregl.Marker({
                element: markerElement,
                draggable: true,
                anchor: "bottom",
            })
                .setLngLat([
                    initialCoordinates.current[1],
                    initialCoordinates.current[0],
                ])
                .addTo(map)

            markerRef.current = marker

            marker.on("dragend", () => {
                const lngLat = marker.getLngLat()

                const newCoordinates: [number, number] = [
                    lngLat.lat,
                    lngLat.lng,
                ]

                reverseGeocoding(newCoordinates)
            })

            reverseGeocoding(initialCoordinates.current)
        })

        map.on("error", (event) => {
            console.error("MapLibre:", event.error)
        })

        return () => {
            markerRef.current?.remove()
            markerRef.current = null

            map.remove()
        }
    }, [reverseGeocoding, styles])

    return (
        <section className="mt-5 space-y-4">

            {/* Mapa */}
            <div
                className={`
                    group relative overflow-hidden rounded-2xl
                    border border-white/10 bg-[#101522]
                    transition-colors duration-300
                    ${styles.border}
                `}
            >
                <div
                    ref={mapContainer}
                    className="nexora-map h-80 w-full sm:h-96"
                />

                {/* Instrucción */}
                <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#09090F]/90 px-4 py-2 text-xs font-medium text-gray-200 shadow-lg backdrop-blur-md">
                    <ArrowsPointingOutIcon
                        className={`size-4 ${styles.icon}`}
                    />
                    Arrastra el marcador para cambiar la ubicación
                </div>
            </div>

            {/* Dirección seleccionada */}
            <div
                className={`
                    rounded-2xl border p-4 sm:p-5
                    ${styles.panel}
                `}
            >
                <div className="mb-3 flex items-center gap-2">
                    <MapPinIcon
                        className={`size-5 ${styles.icon}`}
                    />

                    <FormLabel color={color} htmlFor="address">
                        Dirección seleccionada
                    </FormLabel>
                </div>

                <FormInput
                    color={color}
                    id="address"
                    type="text"
                    placeholder={
                        loadingAddress
                            ? "Obteniendo dirección..."
                            : "Selecciona una ubicación en el mapa"
                    }
                    value={address}
                    readOnly
                    disabled={loadingAddress}
                    {...register("location.address")}
                />

                {"location" in errors && errors.location?.address && (
                    <FormError>
                        {errors.location?.address.message}
                    </FormError>
                )}

                <p className="mt-2 text-xs text-gray-500">
                    {loadingAddress
                        ? "Estamos identificando la dirección..."
                        : "Puedes modificar la ubicación arrastrando el marcador."}
                </p>
            </div>
        </section>
    )
}