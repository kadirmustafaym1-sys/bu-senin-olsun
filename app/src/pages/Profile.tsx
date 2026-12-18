import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bell,
  Check,
  ChevronRight,
  Gift,
  HelpCircle,
  LogOut,
  MapPin,
  Pencil,
  RotateCcw,
  Shield,
  Star,
  Trophy,
  User,
} from "lucide-react";
import { Avatar, Badge, Button, PageTransition, Progress, SectionHead, StarMark } from "../components/UI";
import { badges, missions, rewards } from "../data/mock";
import { useApp } from "../state/AppContext";

export default function Profile() {
  const { name, points, completed, completedHunts, huntStreak, coupons, level, levelProgress, pointsToNext, setOnboarded, resetDemo, toast } = useApp();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(name);
  const [notifications, setNotifications] = useState(true);
  const initials = name.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase() || "GZ";
  const earnedBadges = badges.filter((b) => b.earned);

  const saveName = () => {
    if (!draft.trim()) return;
    setOnboarded(draft);
    setEditing(false);
    toast("Adın güncellendi", "success");
  };

  return (
    <PageTransition>
      <div className="profile-page">
        <div className="profile-hero">
          <div className="profile-hero__bg" />
          <div className="profile-hero__content">
            <div className="profile-avatar-wrap">
              <Avatar initials={initials} size="xl" tone="gold" />
              <span className="profile-level">Lv {level}</span>
            </div>
            <div className="profile-identity">
              {editing ? (
                <div className="profile-edit">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveName()}
                    autoFocus
                    maxLength={24}
                  />
                  <button type="button" className="icon-btn" onClick={saveName} aria-label="Kaydet"><Check size={17} /></button>
                </div>
              ) : (
                <h1>{name} <button type="button" className="profile-edit-btn" onClick={() => { setDraft(name); setEditing(true); }} aria-label="Adı düzenle"><Pencil size={14} /></button></h1>
              )}
              <p><MapPin size={14} /> Kayseri · {completed.length} görev tamamlandı</p>
              <div className="profile-hero__badges">
                <Badge tone="gold"><StarMark size={12} /> {points.toLocaleString("tr-TR")} puan</Badge>
                <Badge tone="green">{huntStreak > 0 ? `${huntStreak} günlük av serisi` : "Av serisi başlat"}</Badge>
              </div>
            </div>
            <div className="profile-hero__level">
              <div><span>Seviye {level}</span><strong>{pointsToNext} puan kaldı</strong></div>
              <Progress value={levelProgress} />
            </div>
          </div>
        </div>

        <div className="profile-stats">
          <div><strong>{completedHunts.length}</strong><span>hazine</span></div>
          <div><strong>{completed.length}</strong><span>görev</span></div>
          <div><strong>{coupons.length}</strong><span>kupon</span></div>
          <div><strong>{earnedBadges.length}</strong><span>rozet</span></div>
          <div><strong>#5</strong><span>sıra</span></div>
        </div>

        <div className="profile-grid">
          <section className="profile-card">
            <SectionHead eyebrow="KOLEKSİYON" title="Rozetlerin" action="Tümü" to="/app/oduller" />
            <div className="profile-badges">
              {badges.slice(0, 4).map((b) => (
                <div key={b.id} className={`profile-badge ${b.earned ? "is-earned" : "is-locked"}`}>
                  <span style={{ color: b.color, background: `${b.color}18` }}><Trophy size={20} /></span>
                  <strong>{b.name}</strong>
                  <small>{b.earned ? "Kazanıldı" : "Kilitli"}</small>
                </div>
              ))}
            </div>
          </section>

          <section className="profile-card">
            <SectionHead eyebrow="SON AKTİVİTE" title="Keşif geçmişin" action="Görevler" to="/app/gorevler" />
            <div className="profile-activity">
              {missions.filter((m) => completed.includes(m.id)).slice(0, 3).map((m) => (
                <Link key={m.id} to={`/app/gorev/${m.id}`} className="profile-activity__row">
                  <span className="profile-activity__icon"><Check size={15} /></span>
                  <div><strong>{m.title}</strong><span>{m.district} · {m.points} puan</span></div>
                  <ChevronRight size={16} />
                </Link>
              ))}
              {completed.length === 0 && <p className="muted">Henüz tamamlanan görev yok. İlk görevini seç.</p>}
            </div>
          </section>
        </div>

        <div className="profile-menu-grid">
          <section className="profile-menu">
            <span className="eyebrow">TERCİHLER</span>
            <div className="profile-menu__row">
              <span className="profile-menu__icon"><Bell size={18} /></span>
              <div><strong>Bildirimler</strong><span>Yeni görev ve kampanya haberleri</span></div>
              <button
                type="button"
                role="switch"
                aria-checked={notifications}
                className={`switch ${notifications ? "is-on" : ""}`}
                onClick={() => setNotifications((v) => !v)}
              >
                <span />
              </button>
            </div>
            <Link to="/app/hazine" className="profile-menu__row">
              <span className="profile-menu__icon"><Star size={18} /></span>
              <div><strong>Hazine Avı</strong><span>{completedHunts.length} hazine · {huntStreak} günlük seri</span></div>
              <ChevronRight size={17} />
            </Link>
            <Link to="/app/oduller" className="profile-menu__row">
              <span className="profile-menu__icon"><Gift size={18} /></span>
              <div><strong>Ödüllerim</strong><span>{coupons.length} kupon · {earnedBadges.length} rozet</span></div>
              <ChevronRight size={17} />
            </Link>
            <Link to="/app/liderlik" className="profile-menu__row">
              <span className="profile-menu__icon"><Trophy size={18} /></span>
              <div><strong>Liderlik</strong><span>Haftalık sıralamayı gör</span></div>
              <ChevronRight size={17} />
            </Link>
          </section>

          <section className="profile-menu">
            <span className="eyebrow">DESTEK & YASAL</span>
            <Link to="/yasal#kvkk" className="profile-menu__row">
              <span className="profile-menu__icon"><Shield size={18} /></span>
              <div><strong>KVKK ve gizlilik</strong><span>Aydınlatma ve veri hakları</span></div>
              <ChevronRight size={17} />
            </Link>
            <Link to="/yasal#kosullar" className="profile-menu__row">
              <span className="profile-menu__icon"><User size={18} /></span>
              <div><strong>Katılım koşulları</strong><span>Oyun ve kampanya kuralları</span></div>
              <ChevronRight size={17} />
            </Link>
            <Link to="/yasal#iletisim" className="profile-menu__row">
              <span className="profile-menu__icon"><HelpCircle size={18} /></span>
              <div><strong>Yardım</strong><span>Sık sorulan sorular ve iletişim</span></div>
              <ChevronRight size={17} />
            </Link>
          </section>
        </div>

        <div className="profile-footer">
          <div>
            <strong>Bu Senin Olsun</strong>
            <span>Kayseri Şehir Oyunu · v0.1 prototip</span>
          </div>
          <div className="profile-footer__actions">
            <button type="button" className="text-link" onClick={resetDemo}><RotateCcw size={14} /> Demo verilerini sıfırla</button>
            <Link to="/" className="text-link"><LogOut size={14} /> Çıkış</Link>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
