import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Clock,
  MapPin,
  Navigation,
  QrCode,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
} from "lucide-react";
import MapView from "../components/MapView";
import { Accordion, Badge, LinkButton, PageTransition, Progress, SectionHead } from "../components/UI";
import { campaign } from "../data/mock";
import { useApp } from "../state/AppContext";

export default function Campaign() {
  const { scans, toast } = useApp();
  const [selectedStore, setSelectedStore] = useState<string | null>(campaign.stores[0]?.id ?? null);
  const store = campaign.stores.find((s) => s.id === selectedStore) ?? campaign.stores[0];
  const scanned = scans.some((s) => s.code === campaign.code);

  return (
    <PageTransition>
      <div className="campaign-page">
        <div className="campaign-hero" style={{ backgroundImage: `url(${campaign.image})` }}>
          <div className="campaign-hero__overlay" />
          <div className="campaign-hero__content">
            <div className="campaign-hero__badges">
              <Badge tone="gold"><Sparkles size={13} /> YILDIZ ÜRÜN</Badge>
              <Badge tone="dark">{campaign.brand.toUpperCase()}</Badge>
            </div>
            <h1>Rafta bir yıldız var.<br /><span>Bul, senin olsun.</span></h1>
            <p>{campaign.description}</p>
            <div className="campaign-hero__meta">
              <span><Store size={15} /> 5 market</span>
              <span><Star size={15} /> 150 ürün</span>
              <span><Clock size={15} /> {campaign.dates}</span>
            </div>
            <div className="campaign-hero__actions">
              <Link to="/app/tara" className="btn btn--primary btn--lg">
                <QrCode size={18} /> Kodu okut
              </Link>
              <button type="button" className="btn btn--ghost-light btn--lg" onClick={() => document.getElementById("marketler")?.scrollIntoView({ behavior: "smooth" })}>
                Marketleri gör
              </button>
            </div>
          </div>
          <div className="campaign-hero__card">
            <span className="eyebrow">KAMPANYA DURUMU</span>
            <strong>{scanned ? "Kod kullanıldı" : "Kodunu bekliyor"}</strong>
            <p>{scanned ? "Ödülün Ödüllerim'de. Kasada QR'ı göster." : "Yıldızlı ürünü bul, etiketteki kodu okut."}</p>
            <div className="campaign-hero__progress">
              <div><span>Kalan stok</span><strong>%68</strong></div>
              <Progress value={68} />
            </div>
            <Link to="/app/oduller" className="text-link">
              Ödüllerime git <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <section className="campaign-steps">
          <div className="campaign-steps__head">
            <span className="eyebrow">4 ADIMDA</span>
            <h2>Yıldızı bul, ödülü kap.</h2>
          </div>
          <div className="campaign-steps__grid">
            {[
              { no: "01", icon: <Store size={21} />, title: "Markete git", body: "Kampanyaya katılan 5 marketten birini seç." },
              { no: "02", icon: <Star size={21} />, title: "Yıldızı bul", body: "Rafta yıldız etiketli ürünü ara." },
              { no: "03", icon: <ScanLine size={21} />, title: "Kodu okut", body: "Etiketteki QR kodu uygulamadan tara." },
              { no: "04", icon: <Check size={21} />, title: "Bedelsiz al", body: "Kasada doğrulanınca ürün senin olur." },
            ].map((s) => (
              <div key={s.no} className="campaign-step">
                <span className="campaign-step__no">{s.no}</span>
                <span className="campaign-step__icon">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="marketler" className="campaign-stores">
          <SectionHead eyebrow="KATILAN MARKETLER" title="Yıldız nerede?" action="Haritada gör" to="/app/harita" />
          <div className="campaign-stores__grid">
            <div className="store-list">
              {campaign.stores.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`store-row ${store?.id === s.id ? "is-active" : ""}`}
                  onClick={() => setSelectedStore(s.id)}
                >
                  <span className="store-row__icon"><Store size={18} /></span>
                  <div>
                    <strong>{s.name}</strong>
                    <span>{s.district} · {s.address}</span>
                  </div>
                  <div className="store-row__right">
                    <Badge tone={s.stock > 25 ? "green" : "gold"}>{s.stock} ürün</Badge>
                    <ArrowRight size={15} />
                  </div>
                </button>
              ))}
            </div>
            <div className="store-map">
              <MapView
                stores={campaign.stores}
                height={360}
                selectedId={store?.id}
                onSelect={setSelectedStore}
              />
              {store && (
                <div className="store-map__card">
                  <span className="eyebrow">{store.district.toUpperCase()}</span>
                  <h3>{store.name}</h3>
                  <p>{store.address}</p>
                  <div className="store-map__meta">
                    <span><Clock size={14} /> {store.hours}</span>
                    <span><Star size={14} /> {store.stock} ürün</span>
                  </div>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${store.lat},${store.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--secondary btn--sm"
                  >
                    <Navigation size={14} /> Yol tarifi
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="campaign-rules">
          <div className="campaign-rules__copy">
            <span className="eyebrow">ŞEFFAF KURALLAR</span>
            <h2>Kura yok. Şans yok. Yıldızlı her ürün bedelsiz.</h2>
            <p>
              Bu kampanya bir çekiliş değildir. Yıldız etiketli ürünü bulan ve kodu doğrulayan herkes
              ürünü bedelsiz alır. Ürün adedi stoklarla sınırlıdır; günlük limit uygulanır.
            </p>
            <div className="campaign-rules__badges">
              <Badge tone="green"><ShieldCheck size={13} /> Adil katılım</Badge>
              <Badge tone="gold"><Star size={13} /> 18+</Badge>
              <Badge tone="neutral"><MapPin size={13} /> 5 market</Badge>
            </div>
          </div>
          <div className="campaign-faq">
            <Accordion title="Kodu nasıl okuturum?" defaultOpen>
              Etiketteki QR kodu uygulamanın “Tara” ekranından okutabilirsin. Kamera izni vermek istemiyorsan
              kodu elle de girebilirsin.
            </Accordion>
            <Accordion title="Ürün bedelini kim ödüyor?">
              Ürün bedeli kampanya sponsoru Usta Kayseri tarafından karşılanır. Mağaza yalnızca kodu doğrular.
            </Accordion>
            <Accordion title="Aynı kodu tekrar kullanabilir miyim?">
              Hayır. Her kod tek kullanımlıktır ve yalnızca bir ürün için geçerlidir.
            </Accordion>
            <Accordion title="Selfie çekmek zorunda mıyım?">
              Hayır. Ödül için ürün fotoğrafı ve kod yeterlidir. Selfie yalnızca isteğe bağlı içerik görevidir.
            </Accordion>
          </div>
        </section>

        <div className="campaign-bottom-cta">
          <div>
            <span className="eyebrow">HAZIR MISIN?</span>
            <h2>İlk yıldız bir rafta saklı.</h2>
            <p>Kodu okut, ürünü kap, puanı topla.</p>
          </div>
          <LinkButton to="/app/tara" variant="gold" size="lg">
            <QrCode size={18} /> Kodu okut
          </LinkButton>
        </div>
      </div>
    </PageTransition>
  );
}
