import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock,
  Crosshair,
  MapPin,
  Navigation,
  Search,
  Star,
  Store,
  X,
} from "lucide-react";
import MapView from "../components/MapView";
import { Badge, Chip, PageTransition } from "../components/UI";
import { missions, campaign, districtFilters } from "../data/mock";
import type { District } from "../data/mock";
import { useApp } from "../state/AppContext";

type ViewFilter = "all" | "missions" | "stores";

export default function MapPage() {
  const { completed, toast } = useApp();
  const [view, setView] = useState<ViewFilter>("all");
  const [district, setDistrict] = useState<"Tümü" | District>("Tümü");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);

  const filteredMissions = useMemo(() => {
    if (view === "stores") return [];
    return missions.filter((m) => {
      const districtOk = district === "Tümü" || m.district === district;
      const queryOk =
        !query.trim() ||
        `${m.title} ${m.district} ${m.clue}`.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR"));
      return districtOk && queryOk;
    });
  }, [view, district, query]);

  const filteredStores = useMemo(() => {
    if (view === "missions") return [];
    return campaign.stores.filter((s) => {
      const districtOk = district === "Tümü" || s.district === district;
      const queryOk =
        !query.trim() ||
        `${s.name} ${s.district} ${s.address}`.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR"));
      return districtOk && queryOk;
    });
  }, [view, district, query]);

  const selectedMission = missions.find((m) => m.id === selected);
  const selectedStore = campaign.stores.find((s) => s.id === selected);

  const locate = () => {
    if (!navigator.geolocation) {
      toast("Tarayıcın konum servisini desteklemiyor.", "error");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocating(false);
        toast("Kayseri merkezine yakın konum alındı. Görevleri haritada görebilirsin.", "success");
      },
      () => {
        setLocating(false);
        toast("Konum izni verilmedi. Harita Kayseri merkezinde açık.", "info");
      },
      { timeout: 6000 },
    );
  };

  return (
    <PageTransition>
      <div className="map-page">
        <div className="map-page__head">
          <div>
            <span className="eyebrow">KAYSERİ · CANLI HARİTA</span>
            <h1>Şehrin haritası</h1>
            <p>Görevleri, marketleri ve yıldızlı ürünleri tek haritada keşfet.</p>
          </div>
          <button type="button" className="btn btn--secondary btn--md" onClick={locate} disabled={locating}>
            <Crosshair size={16} /> {locating ? "Konum alınıyor..." : "Konumum"}
          </button>
        </div>

        <div className="map-toolbar">
          <div className="map-toolbar__search">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Görev veya market ara"
              aria-label="Haritada ara"
            />
          </div>
          <div className="map-toolbar__chips">
            <Chip active={view === "all"} onClick={() => setView("all")}>Tümü</Chip>
            <Chip active={view === "missions"} onClick={() => setView("missions")}>Görevler</Chip>
            <Chip active={view === "stores"} onClick={() => setView("stores")}>Marketler</Chip>
          </div>
        </div>

        <div className="district-row" aria-label="İlçe filtresi">
          {districtFilters.map((d) => (
            <Chip key={d} active={district === d} onClick={() => setDistrict(d)}>
              {d}
            </Chip>
          ))}
        </div>

        <div className="map-stage">
          <MapView
            missions={filteredMissions}
            stores={filteredStores}
            height="100%"
            selectedId={selected}
            onSelect={setSelected}
            className="map-stage__map"
            fitToMarkers={filteredMissions.length + filteredStores.length <= 4}
          />

          <div className="map-stage__legend">
            <span><i className="legend-dot legend-dot--gold" /> Görev</span>
            <span><i className="legend-dot legend-dot--green" /> Market</span>
            <span><i className="legend-dot legend-dot--terracotta" /> Yıldız ürün</span>
          </div>

          <div className="map-stage__count">
            <strong>{filteredMissions.length}</strong> görev · <strong>{filteredStores.length}</strong> market
          </div>

          <AnimatePresence>
            {(selectedMission || selectedStore) && (
              <motion.div
                className="map-sheet"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 30, opacity: 0 }}
                transition={{ duration: 0.28 }}
              >
                <button
                  type="button"
                  className="map-sheet__close"
                  onClick={() => setSelected(null)}
                  aria-label="Kapat"
                >
                  <X size={16} />
                </button>

                {selectedMission && (
                  <>
                    <div className="map-sheet__image" style={{ backgroundImage: `url(${selectedMission.image})` }}>
                      <span className="map-sheet__badge"><Star size={13} /> {selectedMission.points} puan</span>
                    </div>
                    <div className="map-sheet__body">
                      <div className="map-sheet__top">
                        <div>
                          <span className="eyebrow">{selectedMission.district.toUpperCase()}</span>
                          <h3>{selectedMission.title}</h3>
                        </div>
                        {completed.includes(selectedMission.id) && (
                          <Badge tone="green"><Check size={12} /> Tamamlandı</Badge>
                        )}
                      </div>
                      <p>{selectedMission.clue}</p>
                      <div className="map-sheet__meta">
                        <span><Clock size={14} /> {selectedMission.duration}</span>
                        <span><MapPin size={14} /> {selectedMission.district}</span>
                        <Badge tone="terracotta">{selectedMission.difficulty}</Badge>
                      </div>
                      <div className="map-sheet__actions">
                        <Link to={`/app/gorev/${selectedMission.id}`} className="btn btn--primary btn--md">
                          Görevi aç <ArrowRight size={15} />
                        </Link>
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${selectedMission.lat},${selectedMission.lng}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn--secondary btn--md"
                        >
                          <Navigation size={15} /> Yol tarifi
                        </a>
                      </div>
                    </div>
                  </>
                )}

                {selectedStore && (
                  <>
                    <div className="map-sheet__store-head">
                      <span className="map-sheet__store-icon"><Store size={22} /></span>
                      <div>
                        <span className="eyebrow">{selectedStore.district.toUpperCase()}</span>
                        <h3>{selectedStore.name}</h3>
                        <p>{selectedStore.address}</p>
                      </div>
                    </div>
                    <div className="map-sheet__body">
                      <div className="map-sheet__meta">
                        <span><Clock size={14} /> {selectedStore.hours}</span>
                        <span><Star size={14} /> {selectedStore.stock} yıldızlı ürün</span>
                      </div>
                      <div className="map-sheet__actions">
                        <Link to="/app/kampanya" className="btn btn--primary btn--md">
                          Kampanyayı gör <ArrowRight size={15} />
                        </Link>
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${selectedStore.lat},${selectedStore.lng}`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn--secondary btn--md"
                        >
                          <Navigation size={15} /> Yol tarifi
                        </a>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="map-page__below">
          <div>
            <span className="eyebrow">HIZLI BAŞLA</span>
            <h2>Yakındaki görevler</h2>
          </div>
          <div className="map-quick-list">
            {filteredMissions.slice(0, 3).map((m) => (
              <Link key={m.id} to={`/app/gorev/${m.id}`} className="map-quick">
                <span className="map-quick__icon"><Star size={15} /></span>
                <div>
                  <strong>{m.title}</strong>
                  <span>{m.district} · {m.points} puan</span>
                </div>
                <ArrowRight size={15} />
              </Link>
            ))}
            {filteredMissions.length === 0 && (
              <p className="muted">Bu filtrede görev yok. Farklı bir ilçe dene.</p>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
