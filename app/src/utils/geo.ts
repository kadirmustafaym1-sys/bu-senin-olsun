export type LatLng = [number, number];

export function distanceMeters(a: LatLng, b: LatLng) {
  const R = 6371000;
  const toRad = (v: number) => (v * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLng = toRad(b[1] - a[1]);
  const lat1 = toRad(a[0]);
  const lat2 = toRad(b[0]);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function bearingDegrees(from: LatLng, to: LatLng) {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const toDeg = (v: number) => (v * 180) / Math.PI;
  const lat1 = toRad(from[0]);
  const lat2 = toRad(to[0]);
  const dLng = toRad(to[1] - from[1]);
  const y = Math.sin(dLng) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export function compassDirection(deg: number) {
  const dirs = ["Kuzey", "Kuzeydoğu", "Doğu", "Güneydoğu", "Güney", "Güneybatı", "Batı", "Kuzeybatı"];
  return dirs[Math.round(deg / 45) % 8];
}

export function heatLevel(meters: number) {
  if (meters <= 35) return { key: "boiling", label: "Kaynıyorsun", hint: "Tam buradasın. Etrafına bak.", color: "#C96B4B", pct: 100 };
  if (meters <= 90) return { key: "hot", label: "Çok sıcak", hint: "Çok yaklaştın. Birkaç adım daha.", color: "#D9854F", pct: 86 };
  if (meters <= 220) return { key: "warm", label: "Sıcak", hint: "Doğru bölgedesin. Gözlerini aç.", color: "#E8B44A", pct: 68 };
  if (meters <= 500) return { key: "mild", label: "Ilık", hint: "Yaklaşıyorsun; yönünü kontrol et.", color: "#B8A45A", pct: 46 };
  if (meters <= 1000) return { key: "cold", label: "Soğuk", hint: "Biraz uzaktasın. İpucunu tekrar oku.", color: "#6D8FA8", pct: 26 };
  return { key: "freezing", label: "Donuyorsun", hint: "Çok uzaktasın. Başlangıç noktasına dön.", color: "#4F6F8F", pct: 10 };
}

export function distanceBand(meters: number) {
  if (meters <= 35) return "0–35 m";
  if (meters <= 90) return "35–90 m";
  if (meters <= 220) return "90–220 m";
  if (meters <= 500) return "220–500 m";
  if (meters <= 1000) return "500 m – 1 km";
  return "1 km+";
}

export function moveLatLng(from: LatLng, northMeters: number, eastMeters: number): LatLng {
  const lat = from[0] + northMeters / 111_320;
  const lng = from[1] + eastMeters / (111_320 * Math.cos((from[0] * Math.PI) / 180));
  return [lat, lng];
}
