import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Tooltip, useMap } from "react-leaflet";
import L from "leaflet";
import type { Mission, Store } from "../data/mock";

interface MapViewProps {
  missions?: Mission[];
  stores?: Store[];
  height?: number | string;
  interactive?: boolean;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  className?: string;
  fitToMarkers?: boolean;
}

function missionIcon(mission: Mission, active: boolean) {
  return L.divIcon({
    className: "",
    html: `<div class="map-pin map-pin--mission ${active ? "is-active" : ""}" style="--pin:${mission.accent}">
      <span class="map-pin__star">★</span>
      <span class="map-pin__label">${mission.order}</span>
    </div>`,
    iconSize: [42, 50],
    iconAnchor: [21, 46],
  });
}

function storeIcon(active: boolean) {
  return L.divIcon({
    className: "",
    html: `<div class="map-pin map-pin--store ${active ? "is-active" : ""}">
      <span class="map-pin__store">M</span>
    </div>`,
    iconSize: [34, 40],
    iconAnchor: [17, 36],
  });
}

function FitBounds({ missions, stores }: { missions: Mission[]; stores: Store[] }) {
  const map = useMap();
  const key = [...missions.map((m) => m.id), ...stores.map((s) => s.id)].join("|");
  useEffect(() => {
    const points = [
      ...missions.map((m) => [m.lat, m.lng] as [number, number]),
      ...stores.map((s) => [s.lat, s.lng] as [number, number]),
    ];
    if (!points.length) return;
    map.fitBounds(L.latLngBounds(points), { padding: [50, 50], maxZoom: 14 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, map]);
  return null;
}

function FlyTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], Math.max(map.getZoom(), 14), { duration: 0.9 });
  }, [lat, lng, map]);
  return null;
}

export default function MapView({
  missions = [],
  stores = [],
  height = 360,
  interactive = true,
  selectedId = null,
  onSelect,
  className = "",
  fitToMarkers = false,
}: MapViewProps) {
  const selectedMission = missions.find((m) => m.id === selectedId);
  const selectedStore = stores.find((s) => s.id === selectedId);

  return (
    <div className={`map-view ${className}`} style={{ height }}>
      <MapContainer
        center={[38.7225, 35.489]}
        zoom={12}
        scrollWheelZoom={interactive}
        dragging={interactive}
        doubleClickZoom={interactive}
        zoomControl={false}
        attributionControl={false}
        className="map-view__canvas"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıcıları'
        />
        {missions.map((m) => (
          <Marker
            key={m.id}
            position={[m.lat, m.lng]}
            icon={missionIcon(m, selectedId === m.id)}
            eventHandlers={{ click: () => onSelect?.(m.id) }}
          >
            <Tooltip direction="top" offset={[0, -36]} opacity={1}>
              <strong>{m.title}</strong>
              <br />
              {m.district} · {m.points} puan
            </Tooltip>
          </Marker>
        ))}
        {stores.map((s) => (
          <Marker
            key={s.id}
            position={[s.lat, s.lng]}
            icon={storeIcon(selectedId === s.id)}
            eventHandlers={{ click: () => onSelect?.(s.id) }}
          >
            <Tooltip direction="top" offset={[0, -28]} opacity={1}>
              <strong>{s.name}</strong>
              <br />
              {s.district} · {s.stock} ürün
            </Tooltip>
          </Marker>
        ))}
        {fitToMarkers && <FitBounds missions={missions} stores={stores} />}
        {selectedMission && <FlyTo lat={selectedMission.lat} lng={selectedMission.lng} />}
        {selectedStore && <FlyTo lat={selectedStore.lat} lng={selectedStore.lng} />}
      </MapContainer>
      <div className="map-view__attribution">
        © OpenStreetMap katkıcıları
      </div>
    </div>
  );
}
