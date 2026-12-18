import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Clock,
  Map,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { Badge, Chip, PageTransition, Progress, SectionHead } from "../components/UI";
import { districtFilters, missions } from "../data/mock";
import type { District } from "../data/mock";
import { getMissionProgress, useApp } from "../state/AppContext";

type StatusFilter = "all" | "open" | "done";

export default function Missions() {
  const { completed } = useApp();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [district, setDistrict] = useState<"Tümü" | District>("Tümü");
  const [status, setStatus] = useState<StatusFilter>("all");
  const progress = getMissionProgress(completed);

  useEffect(() => {
    setQuery(params.get("q") ?? "");
  }, [params]);

  const filtered = useMemo(() => {
    return missions.filter((m) => {
      const queryOk =
        !query.trim() ||
        `${m.title} ${m.district} ${m.clue} ${m.kind}`.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR"));
      const districtOk = district === "Tümü" || m.district === district;
      const done = completed.includes(m.id);
      const statusOk = status === "all" || (status === "done" ? done : !done);
      return queryOk && districtOk && statusOk;
    });
  }, [query, district, status, completed]);

  return (
    <PageTransition>
      <div className="missions-page">
        <div className="missions-head">
          <div>
            <span className="eyebrow">KAYSERİ · 6 BÖLGE</span>
            <h1>Görevler</h1>
            <p>Her görev bir hikâye, her ipucu bir kapı. Birini seç ve şehre karış.</p>
          </div>
          <Link to="/app/harita" className="btn btn--secondary btn--md">
            <Map size={16} /> Haritada gör
          </Link>
        </div>

        <div className="missions-progress-card">
          <div>
            <span className="eyebrow">ŞEHİR KEŞFİ</span>
            <strong>{completed.length} / {missions.length} görev tamamlandı</strong>
          </div>
          <div className="missions-progress-card__bar">
            <Progress value={progress} />
            <span>%{progress}</span>
          </div>
          <div className="missions-progress-card__reward">
            <Star size={16} />
            <span>Tüm görevler = <strong>Kayseri Ustası</strong> rozeti</span>
          </div>
        </div>

        <div className="missions-toolbar">
          <div className="missions-search">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Görev ara: kale, lezzet, Erciyes..."
              aria-label="Görev ara"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="missions-search__clear">
                Temizle
              </button>
            )}
          </div>
          <div className="missions-filters">
            <SlidersHorizontal size={16} />
            <Chip active={status === "all"} onClick={() => setStatus("all")}>Tümü</Chip>
            <Chip active={status === "open"} onClick={() => setStatus("open")}>Açık</Chip>
            <Chip active={status === "done"} onClick={() => setStatus("done")}>Tamamlanan</Chip>
          </div>
        </div>

        <div className="district-row">
          {districtFilters.map((d) => (
            <Chip key={d} active={district === d} onClick={() => setDistrict(d)}>
              {d}
            </Chip>
          ))}
        </div>

        <h2 className="sr-only">Görev listesi</h2>
        <div className="missions-grid">
          {filtered.map((m) => {
            const done = completed.includes(m.id);
            return (
              <Link key={m.id} to={`/app/gorev/${m.id}`} className={`mission-card ${done ? "is-done" : ""}`}>
                <div className="mission-card__image" style={{ backgroundImage: `url(${m.image})` }}>
                  <div className="mission-card__image-top">
                    <Badge tone="dark">{m.kind.toUpperCase()}</Badge>
                    <span className="mission-card__points"><Star size={13} /> {m.points}</span>
                  </div>
                  {done && (
                    <span className="mission-card__done">
                      <Check size={18} /> Tamamlandı
                    </span>
                  )}
                </div>
                <div className="mission-card__body">
                  <div className="mission-card__top">
                    <span className="eyebrow">{m.district.toUpperCase()} · GÖREV {String(m.order).padStart(2, "0")}</span>
                    <Badge tone={m.difficulty === "Kolay" ? "green" : m.difficulty === "Orta" ? "gold" : "terracotta"}>
                      {m.difficulty}
                    </Badge>
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.clue}</p>
                  <div className="mission-card__meta">
                    <span><MapPin size={14} /> {m.district}</span>
                    <span><Clock size={14} /> {m.duration}</span>
                  </div>
                  <div className="mission-card__footer">
                    <span>{done ? "Tekrar göz at" : "Görevi başlat"}</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            <span className="empty-state__icon"><Search size={22} /></span>
            <h3>Bu filtrede görev yok.</h3>
            <p>Aramanı değiştir veya farklı bir ilçe seç.</p>
            <button type="button" className="btn btn--secondary btn--md" onClick={() => { setQuery(""); setDistrict("Tümü"); setStatus("all"); }}>
              Filtreleri temizle
            </button>
          </div>
        )}

        <div className="missions-bottom-cta">
          <div>
            <span className="eyebrow">BİR SONRAKİ ADIM</span>
            <h2>Haritada yeni bir iz var.</h2>
            <p>Görevlerin konumlarını gör, rotanı çiz.</p>
          </div>
          <Link to="/app/harita" className="btn btn--gold btn--md">
            Haritayı aç <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
