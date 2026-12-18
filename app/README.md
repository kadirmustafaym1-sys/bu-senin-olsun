# Bu Senin Olsun — Uygulama Prototipi

Kayseri merkezli, hazine avı odaklı şehir oyunu + marka aktivasyonu fikrinin **çalışan yüksek çözünürlüklü ön yüz prototipi**.

**Canlı:** https://kadirmustafaym1-sys.github.io/bu-senin-olsun/

> Bu bir front-end prototiptir. Gerçek ödeme, gerçek kullanıcı hesapları, gerçek QR güvenliği ve marka entegrasyonları için arka uç (backend) gerekir. Demo verileri `src/data/mock.ts` içindedir.

## Çalıştırma

```bash
cd app
npm install
npm run dev
```

Aç: **http://localhost:5173**

## Yayınlama

- GitHub Pages: `https://kadirmustafaym1-sys.github.io/bu-senin-olsun/`
- Alt yol: `/bu-senin-olsun/` (`VITE_BASE_PATH=/bu-senin-olsun/ npm run build`)
- SPA geri dönüşü: build sonrası `dist/index.html` → `dist/404.html`
- Deploy: `main` dalına push veya manuel `gh workflow run deploy.yml -R kadirmustafaym1-sys/bu-senin-olsun --ref main` → GitHub Actions (`.github/workflows/deploy.yml`)
- Görseller `images/...` göreli yoluyla çalışır; `<base href>` Vite `base` değerinden gelir.

## Ekranlar

| Rota | Ekran |
|---|---|
| `/` | Tanıtım sayfası |
| `/basla` | 3 adımlı onboarding |
| `/app` | Keşfet / ana sayfa |
| `/app/harita` | Kayseri canlı haritası |
| `/app/hazine` | 4 hazine avı, günün hazinesi, sıcaklık rehberi |
| `/app/hazine/:id` | Av özeti, 3 zorlu zihin aşaması, harita, sıcak-soğuk, saha kartı, kasa şifresi |
| `/app/gorevler` | Görev listesi ve filtreler |
| `/app/gorev/:id` | Görev detayı, ipucu, cevap |
| `/app/kampanya` | Yıldız Ürün kampanyası |
| `/app/tara` | QR / kod doğrulama |
| `/app/oduller` | Ödül mağazası, kuponlar, rozetler |
| `/app/liderlik` | Liderlik tablosu |
| `/app/profil` | Profil, rozetler, ayarlar |
| `/yasal` | KVKK, koşullar, kampanya kuralları |
| `/isletme` | Marka / B2B tanıtım sayfası |
| `/isletme/panel` | Marka paneli (demo dashboard) |

## Demo kodları

- `YILDIZ38` → Yıldız Ürün kuponu (+200 puan)
- `GOREV-kale` → Kale görevi saha doğrulaması
- `GOREV-gesi` → Gesi görevi saha doğrulaması

## Teknoloji

- React 18 + TypeScript + Vite
- React Router
- Leaflet + React Leaflet (OpenStreetMap)
- Framer Motion
- Lucide ikonları
- `qrcode.react` (kupon QR)
- `@zxing/browser` (kamera ile QR tarama)
- localStorage (demo state)

## Zorluk ve av akışı

- Her av **3 zorlu zihin aşaması + 1 saha kartı** içerir.
- Zihin aşamaları şifrenin ilk üç karakterini verir; dördüncü karakter yalnızca hedefteki saha kartındadır.
- Hedef haritada yoktur; sadece arama alanı gösterilir. Saha kartı hedefe 35–45 m kalınca açılır.
- Bu yüzden av, sıcak-soğuk oynanmadan tamamlanamaz.
- Zorluk etiketleri: **Zor**, **Çok zor**, **Efsane**.
- Sorular çok adımlıdır: mantık gridi, yalancı tanık, eşzamanlı denklem, köprü geçişi, saat aralığı, 12 sikke, 100 kapı, kare sayımı, mum oranı.
- Finalde parçalar karışık gösterilir; oyuncu doğru sıraya koyar.

> Saha kartı metinleri ve kodlar prototip içindir. Üretimde gerçek, izinli saha yerleşimleri kullanılmalı; kodlar sunucuda doğrulanmalı ve istemci paketine gömülmemelidir.

## Neler çalışıyor?

- Onboarding, isim kaydı, localStorage kalıcılığı
- Kayseri haritası, görev/market filtreleri, marker seçimi, yol tarifi
- Hazine avı: 3 zorlu zihin aşaması, arama alanı, sıcak-soğuk, pusula, saha kartı, kasa şifresi
- Hedef haritada gizli; demo adım butonları + gerçek konum desteği
- Av serisi, puan, rozet, kaydetme
- Görev cevaplama, puan kazanma, tamamlanma durumu
- QR kamera tarama + manuel kod + demo kodları
- Ödül alma, kupon QR'ı, kupon kullanma
- Liderlik tablosu, profil, rozetler
- Marka paneli sekmeleri, grafikler, mağaza tablosu, UGC, rapor indirme (demo)
- Marka başvuru formu
- KVKK/koşullar sayfası

## Üretim için eksikler

1. **Backend:** Auth, kullanıcı, görev, hazine, puan, kupon, stok, ödül, marka paneli API'leri.
2. **QR güvenliği:** Her etiket için imzalı/tek kullanımlık token; sunucu tarafı doğrulama; rate limit.
3. **Sıcak-soğuk güvenliği:** Hedef koordinatı ve saha kartı kodları istemciye gönderilmemeli; sunucu tarafı mesafe ve şifre doğrulaması.
4. **Bildirim:** Günlük hazine bildirimi, av serisi hatırlatması, arkadaş yarışı.
5. **Ödeme:** Marka faturaları, kupon mutabakatı, gerekirse ödeme sağlayıcı.
6. **Harita:** Ticari kullanım için MapTiler/Mapbox/Google Maps lisansı; Kayseri'ye ait lisanslı fotoğraflar.
7. **KVKK:** Aydınlatma, açık rıza, veri işleme envanteri, saklama-imha, VERBİS değerlendirmesi.
8. **Moderasyon:** UGC onayı, şikâyet, sahte hesap ve suiistimal tespiti.
9. **Analitik:** Funnel, redemption, retention, mağaza bazlı raporlar.
10. **Test:** Unit, E2E (Playwright), yük testi, erişilebilirlik.
11. **Dağıtım:** PWA veya App Store/Google Play; push notification; deep link.
12. **Hukuk:** Kampanya koşulları, MPİ kapsam değerlendirmesi, marka sözleşmeleri.

## Tasarım

- Oyun teması: canlı gradientler, 3D butonlar, sticker kartlar, maskot ve hazine sandığı.
- Animasyonlar: yıldız parlaması, yüzen maskot/sandık, hover kart hareketleri, başarı konfetisi.
- `game-theme` yalnızca oyuncu tarafında; marka paneli okunabilir açık temada kalır.

## Test

Route, build ve Lighthouse sonuçları: [TESTING.md](TESTING.md).

## Görseller

Bazı Kayseri fotoğrafları Wikimedia Commons'tan alınmıştır. Lisans ve atıf bilgileri: [IMAGE_CREDITS.md](IMAGE_CREDITS.md). Üretimde tüm görseller lisanslı Kayseri fotoğraflarıyla değiştirilmelidir.

## Not

`npm run build` çalışır. Route bazlı chunk’lar ayrıldı; `zxing` yalnızca tarama sayfasında yükleniyor.
