import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, FileText, Mail, ShieldCheck, ScrollText } from "lucide-react";
import { Logo, Badge, PageTransition } from "../components/UI";

type Tab = "kvkk" | "kosullar" | "kampanya" | "iletisim";

const tabs: { id: Tab; label: string; icon: LucideIcon }[] = [
  { id: "kvkk", label: "KVKK", icon: ShieldCheck },
  { id: "kosullar", label: "Katılım koşulları", icon: ScrollText },
  { id: "kampanya", label: "Kampanya kuralları", icon: FileText },
  { id: "iletisim", label: "İletişim", icon: Mail },
];

export default function Legal() {
  const [tab, setTab] = useState<Tab>("kvkk");

  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as Tab;
    if (tabs.some((t) => t.id === hash)) setTab(hash);
  }, []);

  return (
    <PageTransition>
      <div className="legal-page">
        <header className="legal-head">
          <Logo />
          <Link to="/" className="back-link"><ArrowLeft size={16} /> Ana sayfa</Link>
        </header>

        <div className="legal-hero">
          <span className="eyebrow">ŞEFFAFLIK MERKEZİ</span>
          <h1>Kurallar, veriler ve iletişim.</h1>
          <p>Bu sayfa, oyunun nasıl çalıştığını ve verilerinin nasıl korunduğunu açıklar.</p>
          <Badge tone="gold">Son güncelleme: 29 Kasım 2026</Badge>
        </div>

        <div className="legal-tabs">
          {tabs.map((t) => (
            <button key={t.id} className={tab === t.id ? "is-active" : ""} onClick={() => setTab(t.id)}>
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        <div className="legal-content">
          {tab === "kvkk" && (
            <>
              <h2>KVKK Aydınlatma Metni</h2>
              <p className="legal-lead">Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında verilerinin nasıl işlendiğini açıklar.</p>
              <h3>Veri sorumlusu</h3>
              <p>Bu Senin Olsun [şirket unvanı], Kayseri. İletişim: kvkk@buseninolsun.app.</p>
              <h3>İşlenen veriler</h3>
              <p>Ad, iletişim bilgisi, görev/kampanya işlem kaydı, doğrulama kodu, isteğe bağlı fotoğraf/video ve pazarlama tercihleri.</p>
              <h3>İşleme amaçları</h3>
              <p>Oyunun yürütülmesi, ödül teslimi, suiistimalin önlenmesi, destek, yasal yükümlülükler ve ayrı rıza verilmesi hâlinde tanıtım.</p>
              <h3>Hukuki sebepler</h3>
              <p>Sözleşmenin ifası, hukuki yükümlülük, meşru menfaat ve fotoğraf/pazarlama için açık rıza.</p>
              <h3>Haklarınız</h3>
              <p>Verilerinize erişme, düzeltme, silme, işlemeye itiraz etme ve zararın giderilmesini talep etme haklarınız vardır. Başvuru: kvkk@buseninolsun.app.</p>
              <h3>Fotoğraf ve selfie</h3>
              <p>Selfie zorunlu değildir. Fotoğrafın reklam amacıyla kullanılması ayrı açık rızaya tabidir; rıza ödül şartı değildir.</p>
            </>
          )}

          {tab === "kosullar" && (
            <>
              <h2>Katılım Koşulları</h2>
              <p className="legal-lead">Oyun ücretsizdir. Satın alma zorunluluğu yoktur. 18 yaşından küçükler katılamaz.</p>
              <h3>Oyunun amacı</h3>
              <p>Kayseri'deki görevleri çözmek, puan toplamak ve sponsorların sağladığı ödülleri kazanmaktır. Büyük ödül kura ile değil, beceri ve sıralama ile belirlenir.</p>
              <h3>El kitabı</h3>
              <p>El kitabı satın almak zorunlu değildir. Kitap sahiplerine ana ödül için ek şans veya ek ipucu verilmez; kitap şehir hikâyeleri, harita ve partner indirimleri sunar.</p>
              <h3>Davranış kuralları</h3>
              <p>Kamuya açık ve güvenli alanlarda oynanır. Özel mülke girilmez, trafik kuralları ihlal edilmez, çevreye zarar verilmez.</p>
              <h3>Diskalifiye</h3>
              <p>Bot, çoklu hesap, kod paylaşımı, sahte doğrulama ve saldırgan içerik tespitinde katılım iptal edilir.</p>
              <h3>Değişiklik</h3>
              <p>Düzenleyen, önceden duyurmak kaydıyla görevleri ve ödülleri güncelleyebilir. Mücbir sebep hâlinde oyun ertelenebilir.</p>
            </>
          )}

          {tab === "kampanya" && (
            <>
              <h2>Yıldız Ürün Kampanya Kuralları</h2>
              <p className="legal-lead">Yıldız etiketli her ürün bedelsizdir. Kura yoktur; kazanan tesadüfle belirlenmez.</p>
              <h3>Katılım</h3>
              <p>Kampanya kapsamındaki marketlerde yıldız etiketli ürünü bulun, etiketteki kodu uygulamaya okutun, kasada doğrulatın. Her kod tek kullanımlıktır.</p>
              <h3>Limit</h3>
              <p>Kişi başı kampanya boyunca 1 ürün; günlük toplam stok mağaza bazında sınırlıdır. Ürünler stoklarla sınırlıdır.</p>
              <h3>Ürün bedeli</h3>
              <p>Ürün bedeli kampanya sponsoru marka tarafından karşılanır. Mağaza yalnızca kod doğrulaması yapar.</p>
              <h3>Doğrulama</h3>
              <p>Düzenleyen; kod, fiş, ürün ve kimlik doğrulaması yapabilir. Sahte/tahrif edilmiş kodlarda ödül verilmez.</p>
              <h3>İletişim</h3>
              <p>Sorular için: destek@buseninolsun.app.</p>
            </>
          )}

          {tab === "iletisim" && (
            <>
              <h2>İletişim</h2>
              <p className="legal-lead">Sorular, iş birlikleri ve destek için buradayız.</p>
              <div className="legal-contact-grid">
                <div><strong>Destek</strong><span>destek@buseninolsun.app</span><small>Hafta içi 09:00–18:00</small></div>
                <div><strong>Marka iş birlikleri</strong><span>marka@buseninolsun.app</span><small>Pilot ve sponsorluk</small></div>
                <div><strong>KVKK</strong><span>kvkk@buseninolsun.app</span><small>Veri hakları başvurusu</small></div>
                <div><strong>Adres</strong><span>Kayseri, Türkiye</span><small>Randevu ile ziyaret</small></div>
              </div>
              <h3>Basın</h3>
              <p>Basın kiti ve görsel arşiv için basın@buseninolsun.app adresine yazabilirsin.</p>
            </>
          )}

          <p className="legal-note">Bu metinler prototip amaçlıdır; yayına almadan önce hukuk ve KVKK uzmanına kontrol ettirilmelidir.</p>
          <p className="legal-note">Görsel kaynakları: Bernard Gagnon, Turan Kaya, Abdurrahman Çam, Dosseman ve Christian1311 — Wikimedia Commons (CC BY-SA / serbest kullanım). Detaylar için `IMAGE_CREDITS.md` dosyasına bakın.</p>
        </div>
      </div>
    </PageTransition>
  );
}
