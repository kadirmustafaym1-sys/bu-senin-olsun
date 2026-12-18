import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  QrCode,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Trophy,
  Users,
  ChevronRight,
  Play,
} from "lucide-react";
import { Logo, Button, LinkButton, Badge, StarMark } from "../components/UI";
import { GameBackground, TreasureChest, StarBuddy } from "../components/GameArt";
import MapView from "../components/MapView";
import { missions, campaign } from "../data/mock";
import { useApp } from "../state/AppContext";

export default function Landing() {
  const { onboarded } = useApp();
  const [active, setActive] = useState<string | null>(null);
  const startTo = onboarded ? "/app" : "/basla";
  const activeMission = useMemo(() => missions.find((m) => m.id === active), [active]);

  return (
    <div className="landing game-theme">
      <GameBackground />
      <header className="landing-nav">
        <Logo />
        <nav className="landing-nav__links" aria-label="Tanıtım menüsü">
          <a href="#nasil">Nasıl çalışır?</a>
          <a href="#harita">Kayseri haritası</a>
          <a href="#markalar">Markalar</a>
          <Link to="/isletme">İşletme girişi</Link>
        </nav>
        <div className="landing-nav__actions">
          <Link to={startTo} className="btn btn--ghost btn--sm">
            Giriş yap
          </Link>
          <Link to={startTo} className="btn btn--primary btn--sm">
            Oyuna başla <ArrowRight size={15} />
          </Link>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero__copy">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="eyebrow-row"
            >
              <Badge tone="gold">
                <Sparkles size={13} /> KAYSERİ · ŞEHİR OYUNU
              </Badge>
              <span className="hero__coords">38.72°K · 35.49°D</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
            >
              Şehir senin
              <br />
              <span className="highlight">oyun alanın.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="hero__lead"
            >
              Her gün yeni bir hazine avı; Kayseri'nin sokaklarında ipuçları,
              sıcak-soğuk izleri ve gerçek ödüller. Ücretsiz oyna; şehri keşfet.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="hero__actions"
            >
              <Link to={startTo} className="btn btn--primary btn--lg">
                Ücretsiz başla <ArrowRight size={18} />
              </Link>
              <a href="#nasil" className="btn btn--secondary btn--lg">
                <Play size={16} /> Nasıl çalışır?
              </a>
            </motion.div>
            <div className="hero__stats">
              <div>
                <strong>4</strong>
                <span>hazine avı</span>
              </div>
              <div>
                <strong>8</strong>
                <span>şehir görevi</span>
              </div>
              <div>
                <strong>150</strong>
                <span>yıldızlı ürün</span>
              </div>
              <div>
                <strong>12</strong>
                <span>yerel partner</span>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="hero__visual"
          >
            <StarBuddy className="hero__buddy" size={104} />
            <TreasureChest className="hero__chest" size={142} />
            <div className="hero__orbit hero__orbit--one" />
            <div className="hero__orbit hero__orbit--two" />
            <div className="phone-frame">
              <div className="phone-frame__notch" />
              <div className="phone-screen">
                <div className="phone-screen__top">
                  <div>
                    <span className="phone-screen__hello">Merhaba, Gezgin</span>
                    <strong>Bugün 4 hazine var.</strong>
                  </div>
                  <span className="phone-screen__points">
                    <StarMark size={12} /> 1.240
                  </span>
                </div>
                <div className="phone-screen__map">
                  <MapView missions={missions.slice(0, 4)} height="100%" interactive={false} />
                </div>
                <div className="phone-screen__mission">
                  <span className="phone-screen__mission-icon">
                    <MapPin size={15} />
                  </span>
                  <div>
                    <small>GÜNÜN HAZİNESİ</small>
                    <strong>Kalenin Gölgesindeki Çeşme</strong>
                    <span>Merkez · 250 puan</span>
                  </div>
                  <ChevronRight size={18} />
                </div>
                <div className="phone-screen__heat">
                  <div className="phone-screen__heat-top">
                    <span>SICAKLIK</span>
                    <strong>Sıcak</strong>
                  </div>
                  <div className="phone-screen__heat-bar"><span /></div>
                  <div className="phone-screen__heat-bottom">
                    <span>Hazineye ~120 m</span>
                    <span>Yön: Kuzeydoğu</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="float-card float-card--top">
              <span className="float-card__icon float-card__icon--gold">
                <StarMark size={18} />
              </span>
              <div>
                <strong>Yıldız bulundu!</strong>
                <span>+200 puan · bedelsiz ürün</span>
              </div>
            </div>

            <div className="float-card float-card--bottom">
              <div className="float-card__avatars">
                <span>SY</span>
                <span>MK</span>
                <span>ZA</span>
              </div>
              <div>
                <strong>Haftanın ilk 10'u</strong>
                <span>Sen 5. sıradasın</span>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="logo-strip" aria-label="Partner markalar">
          <span>Kayseri'nin yerel markalarıyla</span>
          <div>
            <strong>Usta Kayseri</strong>
            <strong>Kayseri Kahve</strong>
            <strong>Gesi Sofrası</strong>
            <strong>Erciyes A.Ş.</strong>
            <strong>Anadolu Market</strong>
          </div>
        </section>

        <section id="nasil" className="landing-section">
          <div className="landing-section__head">
            <span className="eyebrow">NASIL ÇALIŞIR?</span>
            <h2>Üç adımda şehri oyuna çevir.</h2>
            <p>Ne uygulama mağazasında arama, ne karmaşık kural. Kaydol, görevi seç, sahaya çık.</p>
          </div>
          <div className="steps-grid">
            {[
              {
                no: "01",
                icon: <MapPin size={22} />,
                title: "Hazineyi seç",
                body: "Her gün yeni bir av. İpucunu çöz, sokağa çık, sıcak-soğukla hedefi bul.",
              },
              {
                no: "02",
                icon: <QrCode size={22} />,
                title: "Sahada bul",
                body: "Haritayı aç, ipucunu çöz. Yıldızlı ürünü bulursan kodu okut.",
              },
              {
                no: "03",
                icon: <Trophy size={22} />,
                title: "Ödülünü al",
                body: "Puan kazan, liderlik tablosunda yüksel, kupon ve deneyimlerin keyfini çıkar.",
              },
            ].map((s) => (
              <div key={s.no} className="step-card">
                <span className="step-card__no" aria-hidden="true">{s.no}</span>
                <span className="step-card__icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="landing-section landing-section--split">
          <div className="split-copy">
            <span className="eyebrow">HAZİNE + ŞEHİR</span>
            <h2>Her gün bir hazine, sokakta bir hikâye.</h2>
            <p>
              <strong>Hazine Avı</strong> ile ipucunu çöz, sokağa çık, sıcak-soğukla hedefi bul.{" "}
              <strong>Şehir Oyunu</strong> ile Kayseri'yi keşfet;{" "}
              <strong>Yıldız Ürün</strong> ile rafta ödül ara.
            </p>
            <div className="split-list">
              <div>
                <span className="split-list__icon"><Star size={18} /></span>
                <div>
                  <strong>Hazine Avı</strong>
                  <span>İpucu, sıcak-soğuk, son bulmaca.</span>
                </div>
              </div>
              <div>
                <span className="split-list__icon"><Store size={18} /></span>
                <div>
                  <strong>Yıldız Ürün</strong>
                  <span>Markette bul, kodu okut, bedelsiz al.</span>
                </div>
              </div>
              <div>
                <span className="split-list__icon"><MapPin size={18} /></span>
                <div>
                  <strong>Şehir Oyunu</strong>
                  <span>İpucunu çöz, puan kazan, şehri keşfet.</span>
                </div>
              </div>
              <div>
                <span className="split-list__icon"><ShieldCheck size={18} /></span>
                <div>
                  <strong>Adil ve şeffaf</strong>
                  <span>Kura yok; her yıldızlı ürün bedelsiz.</span>
                </div>
              </div>
            </div>
            <Link to={startTo} className="btn btn--dark btn--md">
              Oyunu keşfet <ArrowRight size={16} />
            </Link>
          </div>

          <div className="split-visual">
            <div className="campaign-preview">
              <div className="campaign-preview__image" style={{ backgroundImage: `url(${campaign.image})` }}>
                <Badge tone="gold">YENİ KAMPANYA</Badge>
                <span className="campaign-preview__brand">{campaign.brand}</span>
              </div>
              <div className="campaign-preview__body">
                <span className="eyebrow">YILDIZ ÜRÜN</span>
                <h3>{campaign.product}</h3>
                <p>{campaign.subtitle}</p>
                <div className="campaign-preview__meta">
                  <span><Store size={14} /> 5 market</span>
                  <span><Star size={14} /> 150 ürün</span>
                </div>
                <div className="campaign-preview__progress">
                  <div><span>Kampanya stoku</span><strong>%68</strong></div>
                  <div className="progress"><span style={{ width: "68%" }} /></div>
                </div>
              </div>
            </div>
            <div className="floating-note">
              <span><Users size={15} /></span>
              <div>
                <strong>2.400+ kişi</strong>
                <small>bu hafta oyunda</small>
              </div>
            </div>
          </div>
        </section>

        <section id="harita" className="landing-section">
          <div className="landing-section__head landing-section__head--row">
            <div>
              <span className="eyebrow">KAYSERİ HARİTASI</span>
              <h2>Şehrin her köşesinde bir iz.</h2>
              <p>Haritadan bir görev seç; hikâyesini oku, ipucunu al, yola çık.</p>
            </div>
            <Link to="/app/harita" className="btn btn--secondary btn--md">
              Haritayı aç <ArrowRight size={16} />
            </Link>
          </div>
          <div className="landing-map">
            <MapView
              missions={missions}
              height={440}
              selectedId={active}
              onSelect={setActive}
            />
            <div className="landing-map__panel">
              {activeMission ? (
                <>
                  <span className="eyebrow">{activeMission.district.toUpperCase()}</span>
                  <h3>{activeMission.title}</h3>
                  <p>{activeMission.clue}</p>
                  <div className="landing-map__meta">
                    <Badge tone="green">{activeMission.points} puan</Badge>
                    <Badge tone="neutral">{activeMission.duration}</Badge>
                    <Badge tone="terracotta">{activeMission.difficulty}</Badge>
                  </div>
                  <Link to={`/app/gorev/${activeMission.id}`} className="btn btn--primary btn--sm">
                    Görevi aç <ArrowRight size={14} />
                  </Link>
                </>
              ) : (
                <>
                  <span className="eyebrow">HARİTAYI KEŞFET</span>
                  <h3>Bir noktaya dokun.</h3>
                  <p>Görevlerin hikâyesini, puanını ve süresini görmek için haritadaki yıldızlara dokun.</p>
                  <div className="landing-map__legend">
                    <span><i className="legend-dot legend-dot--gold" /> Görev</span>
                    <span><i className="legend-dot legend-dot--green" /> Market</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <section id="markalar" className="brand-band">
          <div>
            <span className="eyebrow">MARKALAR İÇİN</span>
            <h2>Rafın içinde bir reklam alanı.</h2>
            <p>
              Yıldız Ürün kampanyasıyla markanızı Kayseri'nin en yakın market rafına taşıyın.
              Garantili deneme, gerçek müşteri içeriği ve ölçülebilir sonuç.
            </p>
            <div className="brand-band__actions">
              <Link to="/isletme" className="btn btn--gold btn--md">
                Pilot başvurusu <ArrowRight size={16} />
              </Link>
              <Link to="/isletme/panel" className="btn btn--ghost-light btn--md">
                Marka panelini gör
              </Link>
            </div>
          </div>
          <div className="brand-band__metrics">
            <div><strong>%70</strong><span>hedef kullanım</span></div>
            <div><strong>150</strong><span>ürün / pilot</span></div>
            <div><strong>5</strong><span>mağaza / pilot</span></div>
            <div><strong>1</strong><span>haftalık rapor</span></div>
          </div>
        </section>

        <section className="final-cta">
          <StarMark size={38} />
          <h2>Kayseri seni bekliyor.</h2>
          <p>İlk görev ücretsiz. İlk yıldız bir rafta. İlk hikâye bugün başlıyor.</p>
          <Link to={startTo} className="btn btn--primary btn--lg">
            Hemen başla <ArrowRight size={18} />
          </Link>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-footer__brand">
          <Logo />
          <p>Kayseri'nin şehir oyunu. Keşfet, bul, kazan.</p>
        </div>
        <div className="landing-footer__links">
          <div>
            <strong>Oyun</strong>
            <Link to="/app/gorevler">Görevler</Link>
            <Link to="/app/harita">Harita</Link>
            <Link to="/app/oduller">Ödüller</Link>
          </div>
          <div>
            <strong>Kurumsal</strong>
            <Link to="/isletme">Markalar</Link>
            <Link to="/isletme/panel">Marka paneli</Link>
            <a href="#nasil">Nasıl çalışır?</a>
          </div>
          <div>
            <strong>Yasal</strong>
            <Link to="/yasal#kvkk">KVKK</Link>
            <Link to="/yasal#kosullar">Koşullar</Link>
            <Link to="/yasal#iletisim">İletişim</Link>
          </div>
        </div>
        <div className="landing-footer__bottom">
          <span>© 2026 Bu Senin Olsun. Tüm hakları saklıdır.</span>
          <span>Kayseri · Türkiye</span>
        </div>
      </footer>
    </div>
  );
}
