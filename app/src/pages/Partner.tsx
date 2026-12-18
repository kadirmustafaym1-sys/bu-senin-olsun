import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  MapPin,
  QrCode,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
  Target,
  Users,
} from "lucide-react";
import { Logo, Badge, Button, LinkButton, StarMark } from "../components/UI";
import { useApp } from "../state/AppContext";

export default function Partner() {
  const { toast } = useApp();
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast("Pilot başvurun alındı. 2 iş günü içinde dönüş yapacağız.", "success");
  };

  return (
    <div className="partner-page">
      <header className="partner-nav">
        <Logo />
        <nav>
          <a href="#nasil">Nasıl çalışır?</a>
          <a href="#paketler">Paketler</a>
          <a href="#panel">Marka paneli</a>
          <Link to="/isletme/panel">Giriş</Link>
        </nav>
        <div>
          <Link to="/" className="btn btn--ghost btn--sm">Oyuna dön</Link>
          <a href="#basvuru" className="btn btn--primary btn--sm">Pilot başvurusu <ArrowRight size={15} /></a>
        </div>
      </header>

      <main>
        <section className="partner-hero">
          <div className="partner-hero__copy">
            <Badge tone="gold"><Sparkles size={13} /> MARKALAR İÇİN</Badge>
            <h1>Rafın içinde<br /><span>bir reklam alanı.</span></h1>
            <p>
              Kayseri'de yıldız etiketli ürün kampanyasıyla markanızı gerçek müşteriyle buluşturun.
              Garantili deneme, ölçülebilir sonuç, yerel içerik.
            </p>
            <div className="partner-hero__actions">
              <a href="#basvuru" className="btn btn--primary btn--lg">Pilot başvurusu <ArrowRight size={18} /></a>
              <Link to="/isletme/panel" className="btn btn--secondary btn--lg">Paneli keşfet</Link>
            </div>
            <div className="partner-hero__trust">
              <span><ShieldCheck size={15} /> Kura yok, şans yok</span>
              <span><MapPin size={15} /> Kayseri pilotu</span>
              <span><QrCode size={15} /> Uçtan uca takip</span>
            </div>
          </div>
          <div className="partner-hero__visual">
            <div className="partner-dash-preview">
              <div className="partner-dash-preview__top">
                <span><StarMark size={15} /> Yıldız Ürün · Usta Kayseri</span>
                <Badge tone="green">AKTİF</Badge>
              </div>
              <div className="partner-dash-preview__metrics">
                <div><span>Kullanım</span><strong>%72</strong><small>+18% hedef</small></div>
                <div><span>Deneme</span><strong>1.084</strong><small>5 mağaza</small></div>
                <div><span>UGC</span><strong>38</strong><small>içerik</small></div>
              </div>
              <div className="partner-dash-preview__chart">
                {[42, 55, 48, 68, 74, 62, 80, 88, 76, 92, 84, 96].map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="partner-dash-preview__foot">
                <span><Store size={14} /> 5 mağaza</span>
                <span><Users size={14} /> 1.240 katılım</span>
                <span><Target size={14} /> %72 hedef</span>
              </div>
            </div>
            <div className="partner-float">
              <span><BarChart3 size={17} /></span>
              <div><strong>Haftalık rapor</strong><small>Her pazartesi 09:00</small></div>
            </div>
          </div>
        </section>

        <section className="partner-logos">
          <span>Kayseri'de birlikte çalıştığımız markalar</span>
          <div>
            <strong>Usta Kayseri</strong>
            <strong>Kayseri Kahve</strong>
            <strong>Gesi Sofrası</strong>
            <strong>Erciyes A.Ş.</strong>
            <strong>Anadolu Market</strong>
          </div>
        </section>

        <section id="nasil" className="partner-section">
          <div className="partner-section__head">
            <span className="eyebrow">NASIL ÇALIŞIR?</span>
            <h2>Dört adımda raf aktivasyonu.</h2>
            <p>Ürününüzü seçin, etiketleyelim, mağazaya taşıyalım, sonucu raporlayalım.</p>
          </div>
          <div className="partner-steps">
            {[
              { no: "01", icon: <Target size={22} />, title: "Ürünü seçin", body: "Pilot için 1 ürün, 150 adet, 5 mağaza." },
              { no: "02", icon: <Star size={22} />, title: "Yıldızla işaretleyin", body: "Tek kullanımlık kodlu etiketler; raf görünürlüğü." },
              { no: "03", icon: <Users size={22} />, title: "Müşteriyi buluşturun", body: "Müşteri bulur, kod okutur, ürünü bedelsiz alır." },
              { no: "04", icon: <BarChart3 size={22} />, title: "Sonucu ölçün", body: "Kullanım, trafik, UGC ve mağaza bazlı rapor." },
            ].map((s) => (
              <div key={s.no} className="partner-step">
                <span className="partner-step__no">{s.no}</span>
                <span className="partner-step__icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="partner-value">
          <div className="partner-value__copy">
            <span className="eyebrow">NEDEN FARKLI?</span>
            <h2>Numune dağıtmak değil; deneyimi ölçmek.</h2>
            <p>
              Klasik numune dağıtımı kaç kişiye ulaştığınızı söylemez. Yıldız Ürün, her kullanımı
              kodla doğrular; hangi mağaza, hangi gün, hangi ürün, kaç tekrar.
            </p>
            <ul>
              <li><Check size={16} /> Garantili ürün denemesi</li>
              <li><Check size={16} /> Mağaza ve saat bazlı kullanım</li>
              <li><Check size={16} /> Gerçek müşteri içeriği (UGC)</li>
              <li><Check size={16} /> Raf görünürlüğü ve marka hatırlanırlığı</li>
            </ul>
            <Link to="/isletme/panel" className="text-link">Örnek raporu gör <ChevronRight size={15} /></Link>
          </div>
          <div className="partner-value__cards">
            <div><strong>%70</strong><span>hedef kullanım oranı</span></div>
            <div><strong>1.240</strong><span>pilot katılımı</span></div>
            <div><strong>38</strong><span>organik içerik</span></div>
            <div><strong>5</strong><span>mağaza / pilot</span></div>
          </div>
        </section>

        <section id="paketler" className="partner-packages">
          <div className="partner-section__head">
            <span className="eyebrow">PAKETLER</span>
            <h2>Pilotla başla, ölçekle büyü.</h2>
            <p>İlk pilot 2 hafta, 1 mağaza, 150 ürün. Sonuç iyiyse 5 mağazaya çık.</p>
          </div>
          <div className="package-grid">
            <div className="package-card">
              <span className="eyebrow">MİKRO PİLOT</span>
              <h3>Tek mağaza</h3>
              <div className="package-card__price">15.000 TL<span> / 2 hafta</span></div>
              <ul>
                <li><Check size={15} /> 1 mağaza, 150 ürün</li>
                <li><Check size={15} /> Etiket + raf görünürlüğü</li>
                <li><Check size={15} /> 3 reels + 10 story</li>
                <li><Check size={15} /> Haftalık rapor</li>
              </ul>
              <a href="#basvuru" className="btn btn--secondary btn--md">Pilot başvurusu</a>
            </div>
            <div className="package-card package-card--featured">
              <Badge tone="gold">EN ÇOK TERCİH EDİLEN</Badge>
              <span className="eyebrow">STANDART</span>
              <h3>5 mağaza</h3>
              <div className="package-card__price">75.000 TL<span> / 4 hafta</span></div>
              <ul>
                <li><Check size={15} /> 5 mağaza, 1.000 ürün</li>
                <li><Check size={15} /> Mağaza eğitimi + POS</li>
                <li><Check size={15} /> 8 reels + 20 story</li>
                <li><Check size={15} /> UGC + detaylı rapor</li>
                <li><Check size={15} /> Vaka çalışması</li>
              </ul>
              <a href="#basvuru" className="btn btn--primary btn--md">Teklif al</a>
            </div>
            <div className="package-card">
              <span className="eyebrow">ŞEHİR SPONSORU</span>
              <h3>12 ay</h3>
              <div className="package-card__price">Özel<span> / yıllık</span></div>
              <ul>
                <li><Check size={15} /> Tüm kampanyalarda ana sponsor</li>
                <li><Check size={15} /> Şehir oyunu bölge sponsoru</li>
                <li><Check size={15} /> El kitabı özel sayfa</li>
                <li><Check size={15} /> Yıl boyu içerik</li>
              </ul>
              <a href="#basvuru" className="btn btn--secondary btn--md">Görüşelim</a>
            </div>
          </div>
        </section>

        <section id="panel" className="partner-panel-band">
          <div>
            <span className="eyebrow">MARKA PANELİ</span>
            <h2>Kampanyanın nabzı, tek ekranda.</h2>
            <p>Kullanım, mağaza performansı, UGC ve haftalık rapor. Ajans raporu beklemeden gör.</p>
            <LinkButton to="/isletme/panel" variant="gold" size="md">Demoyu aç <ArrowRight size={16} /></LinkButton>
          </div>
          <div className="partner-panel-band__mock">
            <div><span>Kullanım</span><strong>%72</strong></div>
            <div><span>Mağaza</span><strong>5</strong></div>
            <div><span>UGC</span><strong>38</strong></div>
            <div><span>ROI</span><strong>3.4x</strong></div>
          </div>
        </section>

        <section id="basvuru" className="partner-form-section">
          <div className="partner-form-section__copy">
            <span className="eyebrow">PİLOT BAŞVURUSU</span>
            <h2>Kayseri'de ilk pilotu birlikte yapalım.</h2>
            <p>Formu doldur; 2 iş günü içinde ürün, mağaza ve takvim planını konuşalım.</p>
            <div className="partner-form-section__note">
              <ShieldCheck size={18} />
              <span>Pilot için ürün bedeli markaya aittir. Etiket, içerik ve rapor bizden.</span>
            </div>
          </div>
          <form className="partner-form" onSubmit={submit}>
            {sent ? (
              <div className="partner-form__success">
                <span><Check size={26} /></span>
                <h3>Başvurun alındı.</h3>
                <p>2 iş günü içinde sana dönüş yapacağız. Bu arada marka panelini inceleyebilirsin.</p>
                <Link to="/isletme/panel" className="btn btn--primary btn--md">Paneli aç <ArrowRight size={15} /></Link>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <label className="field"><span>Ad soyad</span><input required placeholder="Adın soyadın" /></label>
                  <label className="field"><span>Marka</span><input required placeholder="Marka adı" /></label>
                </div>
                <div className="form-row">
                  <label className="field"><span>E-posta</span><input type="email" required placeholder="ad@marka.com" /></label>
                  <label className="field"><span>Telefon</span><input type="tel" required placeholder="05xx xxx xx xx" /></label>
                </div>
                <label className="field"><span>Kategori</span>
                  <select defaultValue="">
                    <option value="" disabled>Seçin</option>
                    <option>Yerel gıda</option>
                    <option>İçecek</option>
                    <option>Atıştırmalık</option>
                    <option>Kişisel bakım</option>
                    <option>Diğer</option>
                  </select>
                </label>
                <label className="field"><span>Pilot hedefiniz</span><textarea rows={3} placeholder="Ürün, mağaza sayısı, hedef..." /></label>
                <Button variant="primary" size="lg" type="submit">Başvuruyu gönder <ArrowRight size={17} /></Button>
                <p className="fine-print">Formu göndererek KVKK aydınlatma metnini okuduğunu kabul edersin.</p>
              </>
            )}
          </form>
        </section>
      </main>

      <footer className="partner-footer">
        <Logo />
        <span>© 2026 Bu Senin Olsun · Kayseri</span>
        <div>
          <Link to="/">Oyuna dön</Link>
          <a href="#basvuru">İletişim</a>
        </div>
      </footer>
    </div>
  );
}
