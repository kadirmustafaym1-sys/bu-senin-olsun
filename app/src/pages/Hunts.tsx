import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bookmark,
  Check,
  Clock,
  Compass,
  Flame,
  Gem,
  MapPin,
  Navigation,
  Route,
  Snowflake,
  Star,
  Target,
  ThermometerSun,
  Trophy,
} from "lucide-react";
import { Badge, LinkButton, PageTransition, SectionHead, StarMark } from "../components/UI";
import { getDailyHunt, hunts } from "../data/hunts";
import { useApp } from "../state/AppContext";

function difficultyTone(d: string): "dark" | "gold" | "terracotta" {
  return d === "Efsane" ? "dark" : d === "Çok zor" ? "gold" : "terracotta";
}

const heatLevels = [
  { label: "Donuyorsun", color: "#4F6F8F", icon: Snowflake, range: "1 km+" },
  { label: "Soğuk", color: "#6D8FA8", icon: Snowflake, range: "500 m – 1 km" },
  { label: "Ilık", color: "#B8A45A", icon: ThermometerSun, range: "220–500 m" },
  { label: "Sıcak", color: "#E8B44A", icon: Flame, range: "90–220 m" },
  { label: "Çok sıcak", color: "#D9854F", icon: Flame, range: "35–90 m" },
  { label: "Kaynıyorsun", color: "#C96B4B", icon: Star, range: "0–35 m" },
];

export default function Hunts() {
  const { completedHunts, savedHunts, huntStreak } = useApp();
  const daily = getDailyHunt();
  const featured = useMemo(() => {
    const open = hunts.find((h) => !completedHunts.includes(h.id));
    return open ?? daily;
  }, [completedHunts, daily]);
  const totalPoints = hunts.reduce((sum, h) => sum + h.points, 0);
  const completedPoints = hunts.filter((h) => completedHunts.includes(h.id)).reduce((s, h) => s + h.points, 0);

  return (
    <PageTransition>
      <div className="hunts-page">
        <div className="hunts-head">
          <div>
            <span className="eyebrow">SICAK · SOĞUK · KAYSERİ</span>
            <h1>Hazine Avı</h1>
            <p>
              Harita hedefi göstermez. İpucunu oku, sokağa çık, sıcak-soğuk tepkileriyle hazineyi bul.
            </p>
          </div>
          <div className="hunt-streak">
            <span className="hunt-streak__icon"><Flame size={20} /></span>
            <div>
              <strong>{huntStreak > 0 ? `${huntStreak} günlük av serisi` : "Av serisi başlat"}</strong>
              <span>{completedHunts.length} / {hunts.length} hazine bulundu</span>
            </div>
          </div>
        </div>

        <section className="hunt-feature" style={{ "--accent": featured.accent } as React.CSSProperties}>
          <div className="hunt-feature__image" style={{ backgroundImage: `url(${featured.image})` }}>
            <Badge tone="gold"><Gem size={13} /> GÜNÜN HAZİNESİ</Badge>
            <span className="hunt-feature__district"><MapPin size={14} /> {featured.district}</span>
          </div>
          <div className="hunt-feature__body">
            <span className="eyebrow">AV {String(hunts.findIndex((h) => h.id === featured.id) + 1).padStart(2, "0")}</span>
            <h2>{featured.title}</h2>
            <p>{featured.intro}</p>
            <div className="hunt-feature__meta">
              <span><Clock size={14} /> {featured.duration}</span>
              <span><Route size={14} /> {featured.distance}</span>
              <span><StarMark size={14} /> {featured.points} puan</span>
              <Badge tone={difficultyTone(featured.difficulty)}>{featured.difficulty}</Badge>
            </div>
            <div className="hunt-feature__actions">
              <Link to={`/app/hazine/${featured.id}`} className="btn btn--primary btn--lg">
                Avı başlat <ArrowRight size={17} />
              </Link>
              <span className="hunt-feature__note"><Navigation size={14} /> Hedef haritada gizli</span>
            </div>
          </div>
        </section>

        <div className="hunts-toolbar">
          <div>
            <span className="eyebrow">TÜM AVLAR</span>
            <h2>Şehirde 4 zorlu iz.</h2>
          </div>
          <div className="hunts-toolbar__stats">
            <span><Target size={14} /> {completedHunts.length}/{hunts.length} tamamlandı</span>
            <span><StarMark size={14} /> {completedPoints}/{totalPoints} puan</span>
            <Link to="/app/liderlik" className="text-link">Liderlik <ArrowRight size={14} /></Link>
          </div>
        </div>

        <div className="hunts-hardbar">
          <span><Target size={18} /></span>
          <div>
            <strong>Masa başında çözülemez.</strong>
            <p>Her avda 3 zorlu zihin aşaması ve yalnızca hedefte açılan bir saha kartı var. Son şifre karakteri sokakta.</p>
          </div>
        </div>

        <div className="hunt-grid">
          {hunts.map((h, idx) => {
            const done = completedHunts.includes(h.id);
            const saved = savedHunts.includes(h.id);
            return (
              <Link key={h.id} to={`/app/hazine/${h.id}`} className={`hunt-card ${done ? "is-done" : ""}`}>
                <div className="hunt-card__image" style={{ backgroundImage: `url(${h.image})` }}>
                  <Badge tone="dark">AV {String(idx + 1).padStart(2, "0")}</Badge>
                  <span className="hunt-card__points"><StarMark size={12} /> {h.points}</span>
                  {done && <span className="hunt-card__done"><Check size={14} /> Bulundu</span>}
                  {saved && !done && <span className="hunt-card__saved"><Bookmark size={13} /></span>}
                </div>
                <div className="hunt-card__body">
                  <div className="hunt-card__top">
                    <span className="eyebrow">{h.district.toUpperCase()}</span>
                    <Badge tone={difficultyTone(h.difficulty)}>{h.difficulty}</Badge>
                  </div>
                  <h3>{h.title}</h3>
                  <p>{h.intro}</p>
                  <div className="hunt-card__meta">
                    <span><Clock size={13} /> {h.duration}</span>
                    <span><Route size={13} /> {h.distance}</span>
                  </div>
                  <div className="hunt-card__foot">
                    <span>{done ? "Hikâyeyi tekrar oku" : "Avı başlat"}</span>
                    <ArrowRight size={15} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <section className="hunt-how">
          <div className="hunt-how__copy">
            <span className="eyebrow">NASIL ÇALIŞIR?</span>
            <h2>Gözün telefonda değil, sokakta olsun.</h2>
            <p>
              Hazineyi bulmak için tek bir nokta verilmez. Önce ipucunu çözersin, sonra bölgeye gidersin.
              Uygulama sıcak-soğuk tepkisi verir; hedefe yaklaştıkça son bulmaca açılır.
            </p>
            <div className="hunt-how__steps">
              <div><span>01</span><strong>İpucunu oku</strong><p>Hikâye ve bölgeyi anla.</p></div>
              <div><span>02</span><strong>Bölgeye git</strong><p>Haritadaki arama alanına gir.</p></div>
              <div><span>03</span><strong>Sıcak-soğuk</strong><p>Yaklaş, uzaklaş, yön bul.</p></div>
              <div><span>04</span><strong>Son bulmaca</strong><p>Hedefteki soruyu çöz, puanı kap.</p></div>
            </div>
          </div>
          <div className="heat-guide">
            <span className="eyebrow">SICAKLIK REHBERİ</span>
            <div className="heat-guide__list">
              {heatLevels.map((l) => (
                <div key={l.label} className="heat-guide__row">
                  <span className="heat-guide__icon" style={{ color: l.color, background: `${l.color}18` }}><l.icon size={15} /></span>
                  <strong>{l.label}</strong>
                  <span>{l.range}</span>
                </div>
              ))}
            </div>
            <p><Compass size={14} /> Yönü merak ediyorsan av içinde “Pusula”yı kullan.</p>
          </div>
        </section>

        <div className="hunts-bottom">
          <div>
            <span className="eyebrow">BİR SONRAKİ İZ</span>
            <h2>Şehirde kaybolmadan bulunmaz.</h2>
            <p>İlk av için yanına rahat ayakkabı, su ve biraz merak al.</p>
          </div>
          <LinkButton to={`/app/hazine/${featured.id}`} variant="gold" size="md">
            {featured.title} <ArrowRight size={16} />
          </LinkButton>
        </div>
      </div>
    </PageTransition>
  );
}
