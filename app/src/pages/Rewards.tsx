import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { AnimatePresence, motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Camera,
  Check,
  Crown,
  Footprints,
  Gift,
  Map,
  Mountain,
  QrCode,
  Star,
  Ticket,
  Trophy,
  X,
} from "lucide-react";
import { Badge, Button, Chip, LinkButton, PageTransition, SectionHead, StarMark } from "../components/UI";
import { badges, rewards } from "../data/mock";
import { useApp } from "../state/AppContext";

type Tab = "catalog" | "coupons" | "badges";

const badgeIcons: Record<string, LucideIcon> = {
  footprints: Footprints,
  map: Map,
  star: Star,
  crown: Crown,
  camera: Camera,
  mountain: Mountain,
};

export default function Rewards() {
  const { points, coupons, redeemReward, useCoupon } = useApp();
  const [tab, setTab] = useState<Tab>("catalog");
  const [selectedCoupon, setSelectedCoupon] = useState<string | null>(null);
  const activeCoupon = useMemo(() => coupons.find((c) => c.id === selectedCoupon), [coupons, selectedCoupon]);
  const earnedCount = badges.filter((b) => b.earned).length;

  return (
    <PageTransition>
      <div className="rewards-page">
        <div className="rewards-head">
          <div>
            <span className="eyebrow">PUANLARINI HARCAMA ZAMANI</span>
            <h1>Ödüller</h1>
            <p>Keşfettikçe kazan. Kazandıkça şehri daha çok keşfet.</p>
          </div>
          <div className="rewards-balance">
            <span className="rewards-balance__icon"><StarMark size={20} /></span>
            <div>
              <strong>{points.toLocaleString("tr-TR")}</strong>
              <span>puanın var</span>
            </div>
            <Link to="/app/gorevler" className="btn btn--secondary btn--sm">Puan kazan</Link>
          </div>
        </div>

        <div className="rewards-tabs">
          <Chip active={tab === "catalog"} onClick={() => setTab("catalog")}>Ödül mağazası</Chip>
          <Chip active={tab === "coupons"} onClick={() => setTab("coupons")}>Kuponlarım ({coupons.length})</Chip>
          <Chip active={tab === "badges"} onClick={() => setTab("badges")}>Rozetler ({earnedCount})</Chip>
        </div>

        {tab === "catalog" && (
          <>
            <SectionHead eyebrow="KATALOG" title="Şehirden ödüller" action="Nasıl puan kazanırım?" to="/app/gorevler" />
            <div className="rewards-grid">
              {rewards.map((r) => {
                const canAfford = points >= r.points;
                const owned = coupons.some((c) => c.rewardId === r.id);
                return (
                  <article key={r.id} className="reward-card">
                    <div className="reward-card__image" style={{ backgroundImage: `url(${r.image})` }}>
                      <Badge tone="dark">{r.category.toUpperCase()}</Badge>
                      <span className="reward-card__cost"><Star size={13} /> {r.points}</span>
                    </div>
                    <div className="reward-card__body">
                      <span className="eyebrow">{r.partner.toUpperCase()}</span>
                      <h3>{r.title}</h3>
                      <p>{r.description}</p>
                      <div className="reward-card__footer">
                        <span className="reward-card__expiry">Son: {r.expires}</span>
                        {owned ? (
                          <Badge tone="green"><Check size={12} /> Alındı</Badge>
                        ) : (
                          <Button
                            variant={canAfford ? "primary" : "secondary"}
                            size="sm"
                            disabled={!canAfford}
                            onClick={() => redeemReward(r)}
                          >
                            {canAfford ? "Ödülü al" : `${r.points - points} puan eksik`}
                          </Button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

        {tab === "coupons" && (
          <div className="coupons-wrap">
            {coupons.length === 0 ? (
              <div className="empty-state">
                <span className="empty-state__icon"><Ticket size={22} /></span>
                <h3>Henüz kuponun yok.</h3>
                <p>Görevleri tamamla, puan topla, ilk ödülünü al.</p>
                <LinkButton to="/app/gorevler" variant="primary" size="md">Görevlere git</LinkButton>
              </div>
            ) : (
              <div className="coupon-grid">
                {coupons.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`coupon-card ${c.used ? "is-used" : ""}`}
                    onClick={() => setSelectedCoupon(c.id)}
                  >
                    <div className="coupon-card__left">
                      <span className="coupon-card__brand">{c.partner}</span>
                      <strong>{c.title}</strong>
                      <span className="coupon-card__expiry">Son kullanma: {c.expires}</span>
                      <Badge tone={c.used ? "neutral" : "green"}>{c.used ? "Kullanıldı" : "Aktif"}</Badge>
                    </div>
                    <div className="coupon-card__qr">
                      <QRCodeSVG value={c.code} size={82} bgColor="#ffffff" fgColor="#0E1B2C" />
                      <span>{c.code}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "badges" && (
          <div className="badges-wrap">
            <div className="badges-intro">
              <span className="badges-intro__icon"><Trophy size={24} /></span>
              <div>
                <span className="eyebrow">KOLEKSİYON</span>
                <h2>{earnedCount} / {badges.length} rozet açıldı</h2>
                <p>Her görev, her yıldız, her paylaşım yeni bir rozet.</p>
              </div>
            </div>
            <div className="badges-grid">
              {badges.map((b) => {
                const Icon = badgeIcons[b.icon] ?? Star;
                return (
                  <div key={b.id} className={`badge-card ${b.earned ? "is-earned" : "is-locked"}`}>
                    <span className="badge-card__icon" style={{ color: b.color, background: `${b.color}18` }}>
                      <Icon size={26} />
                    </span>
                    <strong>{b.name}</strong>
                    <span>{b.desc}</span>
                    {b.earned ? <Badge tone="green"><Check size={12} /> Kazanıldı</Badge> : <Badge tone="neutral">Kilitli</Badge>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="rewards-bottom">
          <div>
            <span className="eyebrow">DAHA FAZLA PUAN</span>
            <h2>Bir görev daha, bir ödül daha.</h2>
            <p>Şehirde keşfedilecek 8 görev var. Hangisi seni bekliyor?</p>
          </div>
          <Link to="/app/harita" className="btn btn--gold btn--md">
            Haritayı aç <ArrowRight size={16} />
          </Link>
        </div>

        <AnimatePresence>
          {activeCoupon && (
            <motion.div className="coupon-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="coupon-modal__card" initial={{ scale: 0.94, y: 18 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96 }}>
                <button type="button" className="coupon-modal__close" onClick={() => setSelectedCoupon(null)} aria-label="Kapat">
                  <X size={18} />
                </button>
                <span className="eyebrow">KUPON</span>
                <h2>{activeCoupon.title}</h2>
                <p>{activeCoupon.partner}</p>
                <div className="coupon-modal__qr">
                  <QRCodeSVG value={activeCoupon.code} size={190} bgColor="#ffffff" fgColor="#0E1B2C" />
                </div>
                <strong className="coupon-modal__code">{activeCoupon.code}</strong>
                <span className="coupon-modal__expiry">Son kullanma: {activeCoupon.expires}</span>
                <div className="coupon-modal__actions">
                  <Button
                    variant="primary"
                    size="md"
                    disabled={activeCoupon.used}
                    onClick={() => useCoupon(activeCoupon.id)}
                  >
                    {activeCoupon.used ? "Kullanıldı" : "Kullanıldı olarak işaretle"}
                  </Button>
                  <Button variant="secondary" size="md" onClick={() => setSelectedCoupon(null)}>
                    Kapat
                  </Button>
                </div>
                <p className="fine-print"><QrCode size={13} /> Kasada bu QR kodu göster.</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
