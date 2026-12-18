import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Crown,
  Gift,
  Medal,
  Star,
  Trophy,
  Users,
} from "lucide-react";
import { Avatar, Badge, Chip, LinkButton, PageTransition, Progress, SectionHead, StarMark } from "../components/UI";
import { leaders } from "../data/mock";
import { useApp } from "../state/AppContext";

export default function Leaderboard() {
  const { name, points } = useApp();
  const [range, setRange] = useState<"week" | "all">("week");

  const list = useMemo(() => {
    const initials = name.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "GZ";
    return leaders
      .map((l) => (l.isYou ? { ...l, name, points, avatar: initials } : l))
      .sort((a, b) => b.points - a.points);
  }, [name, points]);

  const podium = [list[1], list[0], list[2]];
  const you = list.find((l) => l.isYou);
  const yourRank = list.findIndex((l) => l.isYou) + 1;

  return (
    <PageTransition>
      <div className="leaderboard-page">
        <div className="leaderboard-head">
          <div>
            <span className="eyebrow">KAYSERİ · CANLI SIRALAMA</span>
            <h1>Liderlik</h1>
            <p>Şehri en çok keşfedenler. Sen de aralarına katıl.</p>
          </div>
          <div className="leaderboard-range">
            <Chip active={range === "week"} onClick={() => setRange("week")}>Bu hafta</Chip>
            <Chip active={range === "all"} onClick={() => setRange("all")}>Tüm zamanlar</Chip>
          </div>
        </div>

        <div className="podium">
          {podium.map((l, i) => {
            const place = i === 0 ? 2 : i === 1 ? 1 : 3;
            return (
              <div key={l.id} className={`podium__item podium__item--${place} ${l.isYou ? "is-you" : ""}`}>
                {place === 1 && <span className="podium__crown"><Crown size={24} /></span>}
                <div className="podium__avatar">
                  <Avatar initials={l.avatar} size={place === 1 ? "xl" : "lg"} tone={place === 1 ? "gold" : place === 2 ? "green" : "terracotta"} />
                  <span className="podium__place">{place}</span>
                </div>
                <strong>{l.name}</strong>
                <span>{l.district}</span>
                <div className="podium__points"><Star size={14} /> {l.points.toLocaleString("tr-TR")}</div>
                <div className="podium__base" />
              </div>
            );
          })}
        </div>

        <div className="leaderboard-grid">
          <section className="leaderboard-list-card">
            <div className="leaderboard-list-card__head">
              <div>
                <span className="eyebrow">SIRALAMA</span>
                <h2>İlk 20</h2>
              </div>
              <span className="leaderboard-list-card__count"><Users size={15} /> 2.400+ oyuncu</span>
            </div>
            <div className="leaderboard-list">
              {list.map((l, i) => (
                <div key={l.id} className={`leader-row leader-row--large ${l.isYou ? "is-you" : ""}`}>
                  <span className={`leader-row__rank ${i < 3 ? `leader-row__rank--${i + 1}` : ""}`}>
                    {i === 0 ? <Crown size={15} /> : i === 1 ? <Trophy size={15} /> : i === 2 ? <Medal size={15} /> : i + 1}
                  </span>
                  <Avatar initials={l.avatar} size="sm" tone={i === 0 ? "gold" : i === 1 ? "green" : i === 2 ? "terracotta" : "navy"} />
                  <div className="leader-row__name">
                    <strong>{l.name} {l.isYou && <Badge tone="gold">SEN</Badge>}</strong>
                    <span>{l.district}</span>
                  </div>
                  <strong className="leader-row__points">{l.points.toLocaleString("tr-TR")}</strong>
                </div>
              ))}
            </div>
          </section>

          <aside className="leaderboard-side">
            <div className="your-rank-card">
              <span className="eyebrow">SENİN SIRALAMAN</span>
              <div className="your-rank-card__top">
                <strong>#{yourRank}</strong>
                <Badge tone="gold"><StarMark size={12} /> {points.toLocaleString("tr-TR")} puan</Badge>
              </div>
              <p>İlk 3'e girmek için <strong>{Math.max(0, (list[2]?.points ?? 0) - points + 1)} puan</strong> daha kazan.</p>
              <Progress value={Math.min(100, Math.round((points / (list[0]?.points || 1)) * 100))} />
              <Link to="/app/gorevler" className="btn btn--primary btn--md">
                Puan kazan <ArrowRight size={15} />
              </Link>
            </div>

            <div className="leaderboard-reward">
              <span className="leaderboard-reward__icon"><Gift size={22} /></span>
              <div>
                <span className="eyebrow">HAFTANIN ÖDÜLÜ</span>
                <h3>Hafta sonu kahvaltısı</h3>
                <p>İlk 3'e girenlerden birine Gesi Sofrası'nda 2 kişilik kahvaltı.</p>
              </div>
              <Badge tone="green">1.200 puan</Badge>
            </div>

            <div className="leaderboard-tip">
              <span><Star size={17} /></span>
              <p><strong>İpucu:</strong> Her görev farklı puan. Zor görevler daha çok puan getirir.</p>
            </div>
          </aside>
        </div>

        <div className="leaderboard-bottom">
          <div>
            <span className="eyebrow">ARKADAŞINI DAVET ET</span>
            <h2>Birlikte keşfetmek daha eğlenceli.</h2>
            <p>Davet ettiğin arkadaşın ilk görevini tamamlayınca ikiniz de 100 puan kazanın.</p>
          </div>
          <button type="button" className="btn btn--gold btn--md" onClick={() => navigator.clipboard?.writeText("https://buseninolsun.app")}>
            Davet linkini kopyala <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </PageTransition>
  );
}
