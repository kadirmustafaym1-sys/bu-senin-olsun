import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  Gift,
  Image,
  LayoutDashboard,
  MapPin,
  Plus,
  Search,
  Settings,
  Star,
  Store,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { Avatar, Badge, Button, Logo, Progress, StarMark } from "../components/UI";
import { campaign } from "../data/mock";
import { useApp } from "../state/AppContext";

type Tab = "overview" | "stores" | "content" | "reports";

const chart = [42, 55, 48, 68, 74, 62, 80, 88, 76, 92, 84, 96];
const stores = [
  { name: "Anadolu Market", district: "Melikgazi", stock: 34, redeemed: 26, rate: 76, status: "Aktif" },
  { name: "Kervan Market", district: "Kocasinan", stock: 28, redeemed: 21, rate: 75, status: "Aktif" },
  { name: "Talas Market", district: "Talas", stock: 41, redeemed: 31, rate: 76, status: "Aktif" },
  { name: "Erciyes Market", district: "Gesi", stock: 22, redeemed: 14, rate: 64, status: "Düşük stok" },
  { name: "Forum Kayseri Market", district: "Melikgazi", stock: 25, redeemed: 16, rate: 64, status: "Aktif" },
];

const ugc = [
  { name: "@selin.kayseri", text: "Rafta yıldızı buldum! Sucuk gerçekten çok iyi.", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80" },
  { name: "@mert.km", text: "Kayseri'de böyle kampanya ilk kez. Kodu okutmak çok kolaydı.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80" },
  { name: "@zeynep.a", text: "Market turu bir oyuna dönüştü. Devamı gelsin!", image: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=700&q=80" },
];

const reports = [
  { name: "Hafta 1 · Kullanım raporu", date: "8 Aralık 2026", size: "2.4 MB" },
  { name: "Mağaza bazlı performans", date: "8 Aralık 2026", size: "1.8 MB" },
  { name: "UGC içerik özeti", date: "7 Aralık 2026", size: "6.1 MB" },
  { name: "Pilot kapanış raporu", date: "14 Aralık 2026", size: "3.2 MB" },
];

export default function PartnerDashboard() {
  const { toast } = useApp();
  const [tab, setTab] = useState<Tab>("overview");
  const [modal, setModal] = useState(false);
  const [campaignName, setCampaignName] = useState("");
  const [campaignStore, setCampaignStore] = useState("5");

  const createCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    setModal(false);
    setCampaignName("");
    toast("Kampanya taslağı oluşturuldu. Onay için ekibimize iletildi.", "success");
  };

  return (
    <div className="dash-shell">
      <aside className="dash-side">
        <Logo />
        <div className="dash-side__brand">
          <span className="dash-side__brand-icon"><Building2 size={18} /></span>
          <div><strong>Usta Kayseri</strong><span>Marka paneli</span></div>
        </div>
        <nav className="dash-nav">
          <span>PANEL</span>
          <button className={tab === "overview" ? "is-active" : ""} onClick={() => setTab("overview")}><LayoutDashboard size={18} /> Genel bakış</button>
          <button className={tab === "stores" ? "is-active" : ""} onClick={() => setTab("stores")}><Store size={18} /> Mağazalar <span className="dash-nav__count">5</span></button>
          <button className={tab === "content" ? "is-active" : ""} onClick={() => setTab("content")}><Image size={18} /> İçerikler <span className="dash-nav__count">38</span></button>
          <button className={tab === "reports" ? "is-active" : ""} onClick={() => setTab("reports")}><FileText size={18} /> Raporlar</button>
          <span>HESAP</span>
          <button><Settings size={18} /> Ayarlar</button>
          <Link to="/app"><ArrowLeft size={18} /> Oyuna dön</Link>
        </nav>
        <div className="dash-side__help">
          <span><StarMark size={18} /></span>
          <strong>Yardım mı lazım?</strong>
          <p>Marka ekibiniz hafta içi 09:00–18:00 arası burada.</p>
          <button type="button" className="text-link" onClick={() => toast("Destek ekibi en kısa sürede dönecek.", "info")}>Destek al <ArrowRight size={13} /></button>
        </div>
      </aside>

      <div className="dash-main">
        <header className="dash-top">
          <div className="dash-top__left">
            <span className="dash-top__breadcrumb">Panel / {tab === "overview" ? "Genel bakış" : tab === "stores" ? "Mağazalar" : tab === "content" ? "İçerikler" : "Raporlar"}</span>
          </div>
          <div className="dash-top__right">
            <div className="dash-search"><Search size={16} /><input placeholder="Ara..." /></div>
            <button type="button" className="icon-btn" onClick={() => toast("Bildirimlerin güncel.", "info")} aria-label="Bildirimler"><Bell size={18} /></button>
            <span className="dash-avatar"><Avatar initials="UK" size="sm" tone="gold" /></span>
            <button type="button" className="btn btn--primary btn--sm" onClick={() => setModal(true)}><Plus size={15} /> Kampanya oluştur</button>
          </div>
        </header>

        <main className="dash-content">
          {tab === "overview" && (
            <>
              <div className="dash-hero">
                <div>
                  <span className="eyebrow">KAMPANYA ÖZETİ</span>
                  <h1>Yıldız Ürün <span>· Usta Kayseri</span></h1>
                  <p>1–14 Aralık 2026 · 5 mağaza · 150 ürün</p>
                </div>
                <div className="dash-hero__actions">
                  <Badge tone="green">AKTİF</Badge>
                  <button type="button" className="btn btn--secondary btn--sm" onClick={() => toast("Kampanya bağlantısı kopyalandı.", "success")}><ExternalLink size={14} /> Paylaş</button>
                </div>
              </div>

              <div className="dash-kpis">
                <div className="dash-kpi">
                  <span className="dash-kpi__icon dash-kpi__icon--gold"><Target size={18} /></span>
                  <div><span>Kullanım oranı</span><strong>%72</strong><small><TrendingUp size={12} /> +18% hedefin üzerinde</small></div>
                </div>
                <div className="dash-kpi">
                  <span className="dash-kpi__icon dash-kpi__icon--green"><Users size={18} /></span>
                  <div><span>Doğrulanan kullanım</span><strong>1.084</strong><small>1.500 hedefin %72'si</small></div>
                </div>
                <div className="dash-kpi">
                  <span className="dash-kpi__icon dash-kpi__icon--terracotta"><Image size={18} /></span>
                  <div><span>UGC içerik</span><strong>38</strong><small>+12 bu hafta</small></div>
                </div>
                <div className="dash-kpi">
                  <span className="dash-kpi__icon dash-kpi__icon--blue"><Store size={18} /></span>
                  <div><span>Aktif mağaza</span><strong>5 / 5</strong><small>1 düşük stok</small></div>
                </div>
              </div>

              <div className="dash-grid">
                <section className="dash-card dash-chart-card">
                  <div className="dash-card__head">
                    <div><span className="eyebrow">GÜNLÜK</span><h2>Kullanım trendi</h2></div>
                    <div className="dash-range"><CalendarDays size={14} /> Son 14 gün <ChevronDown size={14} /></div>
                  </div>
                  <div className="dash-chart">
                    <div className="dash-chart__y"><span>120</span><span>80</span><span>40</span><span>0</span></div>
                    <div className="dash-chart__bars">
                      {chart.map((h, i) => (
                        <div key={i} className="dash-chart__bar" style={{ height: `${h}%` }}>
                          <span>{Math.round(h * 1.5)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="dash-chart__x">
                    {["1 Ara", "3 Ara", "5 Ara", "7 Ara", "9 Ara", "11 Ara", "13 Ara"].map((d) => <span key={d}>{d}</span>)}
                  </div>
                  <div className="dash-chart__legend"><span><i /> Kullanım</span><span><i className="is-muted" /> Hedef</span></div>
                </section>

                <section className="dash-card dash-health">
                  <div className="dash-card__head"><div><span className="eyebrow">SAĞLIK</span><h2>Kampanya nabzı</h2></div><Badge tone="green">İyi</Badge></div>
                  <div className="dash-health__score"><strong>8,4</strong><span>/ 10</span></div>
                  <p>Kullanım hedefin üzerinde. Gesi mağazasında stok azalıyor.</p>
                  <div className="dash-health__rows">
                    <div><span>Kullanım</span><strong>%72</strong><Progress value={72} /></div>
                    <div><span>Mağaza uyumu</span><strong>%96</strong><Progress value={96} /></div>
                    <div><span>İçerik üretimi</span><strong>%64</strong><Progress value={64} /></div>
                  </div>
                  <button type="button" className="text-link" onClick={() => setTab("stores")}>Mağaza detayı <ArrowRight size={14} /></button>
                </section>
              </div>

              <div className="dash-grid dash-grid--2">
                <section className="dash-card">
                  <div className="dash-card__head"><div><span className="eyebrow">MAĞAZALAR</span><h2>Performans</h2></div><button type="button" className="text-link" onClick={() => setTab("stores")}>Tümü <ArrowRight size={14} /></button></div>
                  <div className="dash-table">
                    <div className="dash-table__head"><span>Mağaza</span><span>Stok</span><span>Kullanım</span><span>Oran</span></div>
                    {stores.map((s) => (
                      <div key={s.name} className="dash-table__row">
                        <div><strong>{s.name}</strong><span>{s.district}</span></div>
                        <span>{s.stock}</span>
                        <span>{s.redeemed}</span>
                        <div className="dash-table__rate"><Progress value={s.rate} /><strong>%{s.rate}</strong></div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="dash-card">
                  <div className="dash-card__head"><div><span className="eyebrow">SON İÇERİKLER</span><h2>Müşteri UGC</h2></div><button type="button" className="text-link" onClick={() => setTab("content")}>Tümü <ArrowRight size={14} /></button></div>
                  <div className="dash-ugc">
                    {ugc.map((u) => (
                      <div key={u.name} className="dash-ugc__row">
                        <img src={u.image} alt="" />
                        <div><strong>{u.name}</strong><p>{u.text}</p></div>
                        <Badge tone="green"><Check size={11} /> Onaylı</Badge>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </>
          )}

          {tab === "stores" && (
            <div className="dash-page">
              <div className="dash-page__head"><div><span className="eyebrow">5 MAĞAZA</span><h1>Mağaza performansı</h1><p>Stok, kullanım ve mağaza bazlı oranlar.</p></div><button type="button" className="btn btn--secondary btn--sm" onClick={() => toast("Mağaza listesi indiriliyor.", "info")}><Download size={14} /> Dışa aktar</button></div>
              <div className="dash-store-cards">
                {stores.map((s) => (
                  <div key={s.name} className="dash-store-card">
                    <div className="dash-store-card__head"><span className="dash-store-card__icon"><Store size={18} /></span><Badge tone={s.status === "Aktif" ? "green" : "gold"}>{s.status}</Badge></div>
                    <h3>{s.name}</h3>
                    <p><MapPin size={14} /> {s.district}</p>
                    <div className="dash-store-card__metrics">
                      <div><span>Stok</span><strong>{s.stock}</strong></div>
                      <div><span>Kullanım</span><strong>{s.redeemed}</strong></div>
                      <div><span>Oran</span><strong>%{s.rate}</strong></div>
                    </div>
                    <Progress value={s.rate} />
                  </div>
                ))}
              </div>
              <div className="dash-card">
                <div className="dash-card__head"><div><span className="eyebrow">DETAY</span><h2>Tüm mağazalar</h2></div></div>
                <div className="dash-table dash-table--wide">
                  <div className="dash-table__head"><span>Mağaza</span><span>İlçe</span><span>Stok</span><span>Kullanım</span><span>Oran</span><span>Durum</span></div>
                  {stores.map((s) => (
                    <div key={s.name} className="dash-table__row">
                      <div><strong>{s.name}</strong></div><span>{s.district}</span><span>{s.stock}</span><span>{s.redeemed}</span><span>%{s.rate}</span><Badge tone={s.status === "Aktif" ? "green" : "gold"}>{s.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "content" && (
            <div className="dash-page">
              <div className="dash-page__head"><div><span className="eyebrow">38 İÇERİK</span><h1>Müşteri içerikleri</h1><p>Kampanya kapsamında paylaşılan UGC'ler.</p></div><Badge tone="green"><Check size={12} /> 32 onaylı</Badge></div>
              <div className="dash-ugc-grid">
                {[...ugc, ...ugc].map((u, i) => (
                  <div key={`${u.name}-${i}`} className="dash-ugc-card">
                    <img src={u.image} alt="" />
                    <div className="dash-ugc-card__body">
                      <strong>{u.name}</strong>
                      <p>{u.text}</p>
                      <div><Badge tone="green"><Check size={11} /> Onaylı</Badge><span>#BuSeninOlsun</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "reports" && (
            <div className="dash-page">
              <div className="dash-page__head"><div><span className="eyebrow">RAPORLAR</span><h1>Kampanya raporları</h1><p>Haftalık ve kapanış raporlarını indir.</p></div><button type="button" className="btn btn--primary btn--sm" onClick={() => toast("Yeni rapor hazırlanıyor. E-posta ile gönderilecek.", "success")}><Plus size={14} /> Rapor oluştur</button></div>
              <div className="dash-report-list">
                {reports.map((r) => (
                  <div key={r.name} className="dash-report">
                    <span className="dash-report__icon"><FileText size={20} /></span>
                    <div><strong>{r.name}</strong><span>{r.date} · PDF · {r.size}</span></div>
                    <button type="button" className="btn btn--secondary btn--sm" onClick={() => toast(`${r.name} indiriliyor.`, "info")}><Download size={14} /> İndir</button>
                  </div>
                ))}
              </div>
              <div className="dash-card dash-report-note">
                <span><BarChart3 size={20} /></span>
                <div><strong>Özel rapor mu lazım?</strong><p>Mağaza, gün, saat veya içerik bazlı özel rapor talep edebilirsin.</p></div>
                <button type="button" className="btn btn--secondary btn--sm" onClick={() => toast("Talebin alındı. 1 iş günü içinde dönüş yapılacak.", "success")}>Talep et</button>
              </div>
            </div>
          )}
        </main>
      </div>

      <AnimatePresence>
        {modal && (
          <motion.div className="dash-modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="dash-modal" initial={{ scale: 0.95, y: 18 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97 }}>
              <button type="button" className="dash-modal__close" onClick={() => setModal(false)} aria-label="Kapat"><X size={18} /></button>
              <span className="eyebrow">YENİ KAMPANYA</span>
              <h2>Kampanya taslağı oluştur.</h2>
              <p>Pilot kapsamını seç; ekibimiz 1 iş günü içinde planı netleştirsin.</p>
              <form onSubmit={createCampaign}>
                <label className="field"><span>Kampanya adı</span><input value={campaignName} onChange={(e) => setCampaignName(e.target.value)} placeholder="Örn. Aralık Yıldız Avı" required /></label>
                <label className="field"><span>Mağaza sayısı</span>
                  <select value={campaignStore} onChange={(e) => setCampaignStore(e.target.value)}>
                    <option value="1">1 mağaza · mikro pilot</option>
                    <option value="5">5 mağaza · standart</option>
                    <option value="15">15 mağaza · ölçek</option>
                  </select>
                </label>
                <label className="field"><span>Ürün adedi</span><input type="number" defaultValue={150} min={50} step={50} /></label>
                <div className="dash-modal__actions">
                  <Button variant="primary" size="md" type="submit">Taslak oluştur <ArrowRight size={15} /></Button>
                  <Button variant="secondary" size="md" type="button" onClick={() => setModal(false)}>Vazgeç</Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="dash-toast-note"><Star size={14} /> Demo verileri · gerçek kampanya değildir</div>
    </div>
  );
}
