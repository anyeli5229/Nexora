import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { divIcon } from "leaflet";
import type { Marker as TMarker, LatLngTuple } from "leaflet";
import { MapContainer, TileLayer, useMap, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { FormInput, FormLabel } from "@/src/shared/components/forms";

const INITIAL_COORDINATES: LatLngTuple = [25.776311, -80.3121477];
const ZOOM = 13;

const markerIcon = divIcon({
  className: "nexora-marker-container",
  html: `
    <div class="nexora-marker">
      <svg
        width="42"
        height="50"
        viewBox="0 0 42 50"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="markerGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#8B5CF6" />
            <stop offset="100%" stop-color="#EC4899" />
          </linearGradient>
        </defs>

        <path
          d="M21 1C9.4 1 1 9.7 1 20.5C1 33 21 49 21 49C21 49 41 33 41 20.5C41 9.7 32.6 1 21 1Z"
          fill="url(#markerGradient)"
          stroke="#F9A8D4"
          stroke-width="1.5"
        />

        <circle
          cx="21"
          cy="20"
          r="7"
          fill="#FFFFFF"
          fill-opacity="0.95"
        />
      </svg>
    </div>
  `,
  iconSize: [42, 50],
  iconAnchor: [21, 49],
  popupAnchor: [0, -45],
})

function CenterMap({ coordinates }: { coordinates: LatLngTuple }) {
  const map = useMap()

  useEffect(() => {
    map.setView(coordinates)
  }, [coordinates, map])

  return null
}

export default function LocationPicker() {
  const [coordinates, setCoordinates] =
    useState<LatLngTuple>(INITIAL_COORDINATES)

  const [address, setAddress] = useState("")
  const [loadingAddress, setLoadingAddress] = useState(false)

  const markerRef = useRef<TMarker>(null)

  const reverseGeocoding = useCallback(
    async (position: LatLngTuple) => {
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

        setAddress(data.address?.Match_addr ?? "Dirección no encontrada")
      } catch (error) {
        console.error("Error al obtener la dirección:", error)
        setAddress("No se pudo obtener la dirección")
      } finally {
        setLoadingAddress(false)
      }
    },
    []
  )

  const eventHandlers = useMemo(
    () => ({
      dragend() {
        const marker = markerRef.current

        if (!marker) return

        const latLng = marker.getLatLng()

        const newCoordinates: LatLngTuple = [
          latLng.lat,
          latLng.lng,
        ];

        setCoordinates(newCoordinates)
        reverseGeocoding(newCoordinates)
      },
    }),
    [reverseGeocoding]
  )

  return (
    <div className="space-y-4">

      {/* Mapa */}
      <div className="overflow-hidden rounded-2xl border border-violet-400/20 bg-[#151522] shadow-lg shadow-violet-950/10">

        <MapContainer
          center={coordinates}
          zoom={ZOOM}
          scrollWheelZoom
          className="nexora-map h-96 w-full"
        >

          {/* Mapa base oscuro */}
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}"
            attribution="Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
            maxZoom={16}
          />

          {/* Etiquetas y nombres de lugares */}
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
            maxZoom={16}
          />

          <Marker
            draggable
            position={coordinates}
            icon={markerIcon}
            eventHandlers={eventHandlers}
            ref={markerRef}
          >
            <Popup>
              <span className="font-medium">
                Ubicación del evento
              </span>
            </Popup>
          </Marker>

          <CenterMap coordinates={coordinates} />

        </MapContainer>
      </div>

      {/* Dirección */}
      <div className="space-y-2">
        <FormLabel color="rosa" htmlFor="address">
          Dirección del evento
        </FormLabel>

        <FormInput
          color="rosa"
          id="address"
          name="address"
          type="text"
          placeholder={
            loadingAddress
              ? "Obteniendo dirección..."
              : "Arrastra el marcador para seleccionar una ubicación"
          }
          value={address}
          readOnly
          disabled={loadingAddress}
        />
      </div>

    </div>
  )
}