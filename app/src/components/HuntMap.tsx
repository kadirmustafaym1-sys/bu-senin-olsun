import { MapContainer, TileLayer, Circle, Marker, Tooltip, useMapEvents } from "react-leaflet";
import L from "leaflet";
import type { Hunt } from "../data/hunts";
import type { LatLng } from "../utils/geo";

interface HuntMapProps {
  hunt: Hunt;
  userPos: LatLng;
  onMove: (pos: LatLng) => void;
  demo: boolean;
  height?: number | string;
  className?: string;
}

function startIcon() {
  return L.divIcon({
    className: "",
    html: `<div class="hunt-start-pin"><span>★</span></div>`,
    iconSize: [40, 46],
    iconAnchor: [20, 42],
  });
}

function userIcon() {
  return L.divIcon({
    className: "",
    html: `<div class="hunt-user-pin"><span></span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}

function ClickHandler({ onMove, demo }: { onMove: (pos: LatLng) => void; demo: boolean }) {
  useMapEvents({
    click(e) {
      if (!demo) return;
      onMove([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

export default function HuntMap({ hunt, userPos, onMove, demo, height = 420, className = "" }: HuntMapProps) {
  return (
    <div className={`map-view hunt-map ${className}`} style={{ height }}>
      <MapContainer
        key={hunt.id}
        center={[hunt.area.lat, hunt.area.lng]}
        zoom={15}
        scrollWheelZoom
        zoomControl={false}
        attributionControl={false}
        className="map-view__canvas"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıcıları'
        />
        <Circle
          center={[hunt.area.lat, hunt.area.lng]}
          radius={hunt.area.radius}
          pathOptions={{
            color: hunt.accent,
            weight: 3,
            dashArray: "10 7",
            fillColor: hunt.accent,
            fillOpacity: 0.16,
          }}
        />
        <Marker position={[hunt.start.lat, hunt.start.lng]} icon={startIcon()}>
          <Tooltip permanent direction="top" offset={[0, -36]} opacity={1}>
            Başlangıç · {hunt.start.label}
          </Tooltip>
        </Marker>
        <Marker position={userPos} icon={userIcon()} zIndexOffset={500}>
          <Tooltip direction="top" offset={[0, -18]} opacity={1}>
            Sen
          </Tooltip>
        </Marker>
        <ClickHandler onMove={onMove} demo={demo} />
      </MapContainer>
      <div className="map-view__attribution">© OpenStreetMap katkıcıları</div>
      {demo && <div className="hunt-map__demo-note">Demo: haritaya dokunarak yürü</div>}
    </div>
  );
}
