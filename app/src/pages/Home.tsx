import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock,
  Compass,
  Flame,
  Footprints,
  Gem,
  Gift,
  MapPin,
  QrCode,
  Route,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import { Badge, LinkButton, Progress, SectionHead, StarMark, Avatar } from "../components/UI";
import MapView from "../components/MapView";
import { missions, campaign, leaders, rewards } from "../data/mock";
import { getDailyHunt, hunts } from "../data/hunts";
import { getMissionProgress, useApp } from "../state/AppContext";

export default function Home() {
  const { name, points, completed, level, levelProgress, pointsToNext, huntStreak, completedHunts } = useApp();
  const dailyHunt = getDailyHunt();
  const nextHunt = hunts.find((h) => !completedHunts.includes(h.id)) ?? dailyHunt;
  const nextMission = useMemo(() => missions.find((m) => !completed.includes(m.id)) ?? missions[0], [completed]);
  const progress = getMissionProgress(completed);
  const today = new Intl.DateTimeFormat("tr-TR", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  const featuredReward = rewards[0];

  return (
    <div className="home page-enter">
      <div className="home__greeting">
        <div>
          <span className="eyebrow">{today.toUpperCase()} · KAYSERİ</span>
          <h1>
            Merhaba, <span className="highlight">{name}</span>.
          </h1>
          <p>Bugün {hunts.length} hazine, {missions.length} görev, rafta 150 yıldız var. Nereden başlıyoruz?</p>
        </div>
        <div className="streak-card">
          <span className="streak-card__icon"><Flame size={18} /></span>
          <div>
            <strong>{huntStreak > 0 ? `${huntStreak} günlük av serisi` : "Av serisi başlat"}</strong>
            <span>Bugün bir hazineye çık, seriyi koru.</span>
          </div>
        </div>
      </div>

      <section className="home-hunt-banner" style={{ "--accent": dailyHunt.accent } as React.CSSProperties}>
        <div className="home-hunt-banner__image" style={{ backgroundImage: `url(${dailyHunt.image})` }}>
          <Badge tone="gold"><Gem size={13} /> GÜNÜN HAZİNESİ</Badge>
          <span className="home-hunt-banner__district"><MapPin size={13} /> {dailyHunt.district}</span>
        </div>
        <div className="home-hunt-banner__copy">
          <span className="eyebrow">SICAK · SOĞUK · KAYSERİ</span>
          <h2>{dailyHunt.title}</h2>
          <p>{dailyHunt.intro}</p>
          <div className="home-hunt-banner__meta">
            <span><Star size={14} /> {dailyHunt.points} puan</span>
            <span><Clock size={14} /> {dailyHunt.duration}</span>
            <span><Route size={14} /> {dailyHunt.distance}</span>
            <span><Flame size={14} /> {huntStreak} günlük seri</span>
          </div>
          <div className="home-hunt-banner__actions">
            <Link to={`/app/hazine/${dailyHunt.id}`} className="btn btn--primary btn--md">
              Avı başlat <ArrowRight size={16} />
            </Link>
            <Link to="/app/hazine" className="btn btn--secondary btn--md">Tüm hazineler</Link>
          </div>
        </div>
        <div className="home-hunt-banner__side">
          <span className="eyebrow">SICAKLIK</span>
          <div className="home-hunt-heat">
            <span><Footprints size={13} /> Yürü</span>
            <span><Compass size={13} /> Yön bul</span>
            <span><Flame size={13} /> Kayna</span>
          </div>
          <div className="home-hunt-dots">
            {hunts.map((h) => (
              <span key={h.id} className={completedHunts.includes(h.id) ? "is-done" : ""} />
            ))}
          </div>
          <strong>{completedHunts.length} / {hunts.length}</strong>
          <p>{completedHunts.length === hunts.length ? "Tüm hazineler bulundu. Yeni avlar yakında." : "Hedef haritada gizli; sıcak-soğuk seni yönlendirecek."}</p>
          <Link to={`/app/hazine/${nextHunt.id}`} className="text-link">Sıradaki av <ArrowRight size={14} /></Link>
        </div>
      </section>

      <div className="home__grid">
        <section className="route-card">
          <div className="route-card__top">
            <div>
              <Badge tone="gold">
                <StarMark size={12} /> GÜNÜN ROTASI
              </Badge>
              <h2>{nextMission.title}</h2>
              <p>{nextMission.story}</p>
            </div>
            <div className="route-ring" style={{ "--progress": `${progress}%` } as React.CSSProperties}>
              <div>
                <strong>{completed.length}</strong>
                <span>/ {missions.length}</span>
              </div>
            </div>
          </div>
          <div className="route-card__meta">
            <span><MapPin size={15} /> {nextMission.district}</span>
            <span><CalendarDays size={15} /> {nextMission.duration}</span>
            <span><Star size={15} /> {nextMission.points} puan</span>
          </div>
          <div className="route-card__actions">
            <Link to={`/app/gorev/${nextMission.id}`} className="btn btn--dark btn--md">
              Görevi başlat <ArrowRight size={16} />
            </Link>
            <Link to="/app/harita" className="btn btn--ghost btn--md">
              Haritada gör
            </Link>
          </div>
          <div className="route-card__progress">
            <div><span>Şehir keşfi</span><strong>%{progress}</strong></div>
            <Progress value={progress} label="Şehir keşfi" />
          </div>
        </section>

        <aside className="level-card">
          <div className="level-card__head">
            <span className="level-dot">Lv {level}</span>
            <Badge tone="green">KAYSERİ KAŞİFİ</Badge>
          </div>
          <div className="level-card__score">
            <strong>{points.toLocaleString("tr-TR")}</strong>
            <span>puan</span>
          </div>
          <div className="level-card__bar">
            <div><span>Sonraki seviye</span><strong>{pointsToNext} puan</strong></div>
            <Progress value={levelProgress} label="Seviye ilerlemesi" />
          </div>
          <div className="level-card__stats">
            <div><strong>{completed.length}</strong><span>görev</span></div>
            <div><strong>3</strong><span>rozet</span></div>
            <div><strong>5.</strong><span>sıra</span></div>
          </div>
          <Link to="/app/oduller" className="level-card__link">
            Ödüllerini gör <ChevronRight size={15} />
          </Link>
        </aside>
      </div>

      <section className="campaign-banner">
        <div className="campaign-banner__image" style={{ backgroundImage: `url(${campaign.image})` }}>
          <Badge tone="gold">YENİ KAMPANYA</Badge>
        </div>
        <div className="campaign-banner__body">
          <span className="eyebrow">{campaign.brand.toUpperCase()} · YILDIZ ÜRÜN</span>
          <h2>Rafta bir yıldız var. Bul, senin olsun.</h2>
          <p>{campaign.description}</p>
          <div className="campaign-banner__meta">
            <span><MapPin size={15} /> 5 market</span>
            <span><Star size={15} /> 150 ürün</span>
            <span><QrCode size={15} /> Kod okut</span>
          </div>
          <div className="campaign-banner__actions">
            <Link to="/app/kampanya" className="btn btn--primary btn--md">
              Kampanyayı gör <ArrowRight size={16} />
            </Link>
            <Link to="/app/tara" className="btn btn--secondary btn--md">
              <QrCode size={16} /> Kodu okut
            </Link>
          </div>
        </div>
      </section>

      <section className="home-section">
        <SectionHead eyebrow="YAKININDA" title="Bugünün görevleri" action="Tümünü gör" to="/app/gorevler" />
        <div className="mission-scroll">
          {missions.slice(0, 5).map((m) => {
            const done = completed.includes(m.id);
            return (
              <Link key={m.id} to={`/app/gorev/${m.id}`} className={`mission-mini ${done ? "is-done" : ""}`}>
                <div className="mission-mini__image" style={{ backgroundImage: `url(${m.image})` }}>
                  <span className="mission-mini__points"><Star size={12} /> {m.points}</span>
                  {done && <span className="mission-mini__done"><CheckMark /></span>}
                </div>
                <div className="mission-mini__body">
                  <span className="mission-mini__district">{m.district}</span>
                  <strong>{m.title}</strong>
                  <span>{m.duration} · {m.difficulty}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="home__split">
        <section className="home-map-card">
          <div className="home-map-card__head">
            <div>
              <span className="eyebrow">KAYSERİ</span>
              <h2>Şehrin nabzı</h2>
            </div>
            <Link to="/app/harita" className="text-link">
              Haritayı aç <ArrowRight size={15} />
            </Link>
          </div>
          <MapView missions={missions.slice(0, 5)} height={300} interactive={false} />
          <div className="home-map-card__legend">
            <span><i className="legend-dot legend-dot--gold" /> Görev</span>
            <span><i className="legend-dot legend-dot--green" /> Market</span>
            <span><Users size={14} /> 2.400+ oyuncu</span>
          </div>
        </section>

        <section className="leader-card">
          <div className="leader-card__head">
            <div>
              <span className="eyebrow">HAFTALIK</span>
              <h2>Liderlik</h2>
            </div>
            <Link to="/app/liderlik" className="text-link">
              Tümü <ArrowRight size={15} />
            </Link>
          </div>
          <div className="leader-list">
            {leaders.slice(0, 5).map((l, i) => (
              <div key={l.id} className={`leader-row ${l.isYou ? "is-you" : ""}`}>
                <span className={`leader-row__rank ${i < 3 ? `leader-row__rank--${i + 1}` : ""}`}>
                  {i < 3 ? <Trophy size={14} /> : i + 1}
                </span>
                <Avatar initials={l.avatar} size="sm" tone={i === 0 ? "gold" : i === 1 ? "green" : i === 2 ? "terracotta" : "navy"} />
                <div className="leader-row__name">
                  <strong>{l.name}</strong>
                  <span>{l.district}</span>
                </div>
                <strong className="leader-row__points">{l.points.toLocaleString("tr-TR")}</strong>
              </div>
            ))}
          </div>
          <div className="leader-card__reward">
            <span><Gift size={17} /></span>
            <div>
              <strong>Haftanın ödülü</strong>
              <small>{featuredReward.title} · {featuredReward.points} puan</small>
            </div>
            <Link to="/app/oduller" className="icon-link" aria-label="Ödüle git">
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>

      <section className="home-cta">
        <div>
          <span className="eyebrow">DAHA FAZLA KEŞİF</span>
          <h2>Bir sonraki hikâye nerede?</h2>
          <p>Haritayı aç, Kayseri'nin 6 bölgesinde görevleri keşfet.</p>
        </div>
        <LinkButton to="/app/harita" variant="gold" size="md">
          Haritaya git <ArrowRight size={16} />
        </LinkButton>
      </section>
    </div>
  );
}

function CheckMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
