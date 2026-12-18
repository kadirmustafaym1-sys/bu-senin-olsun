# Test Notları

## Build

```bash
npm run build
```

Sonuç: başarılı. Route bazlı chunk'lar ayrıldı; `zxing` yalnızca tarama sayfasında yükleniyor.

## Route kontrolü

320, 360, 375, 390 ve 1440 px genişliklerde kontrol edilen rotalar:

- `/`
- `/basla`
- `/app`
- `/app/harita`
- `/app/hazine`
- `/app/hazine/burunguz`
- `/app/gorevler`
- `/app/gorev/hunat`
- `/app/kampanya`
- `/app/tara`
- `/app/oduller`
- `/app/liderlik`
- `/app/profil`
- `/isletme`
- `/isletme/panel`
- `/yasal`

Sonuç: yatay taşma yok, konsol hatası yok.

## Zorluk / bulmaca testi

- Bürüngüz: Dört Dükkân → **Kalaycı**; Pastırma Terazisi → **200**; Kayıp Bakır Tepsi → **Salih**; saha kartı **4**; kasa **K2S4**.
- Hunat: Dört Ustanın İfadesi → **Nakkaş**; Avlunun Kareleri → **1** (55 → 10 → 1); İki Mum → **3**; saha kartı **6**; kasa **N136**.
- Talas: Dört Yürüyüşçü → **17**; Talas Saat Kulesi → **11**; Seyir Defteri → **Limonata**; saha kartı **5**; kasa **82L5**.
- Gesi: Beş Kuş Evi → **2**; On İki Sikke → **3**; Yüz Kuş Evi → **10**; saha kartı **7**; kasa **2317**.
- Saha kartı, hedefe 35–45 m yaklaşmadan açılmıyor; kasa şifresi saha kartı olmadan tamamlanamıyor.
- Zihin aşamaları 320, 360, 375 ve 390 px genişliklerde yatay taşma yapmıyor.
- Final modalı 320 px’te taşmıyor; parçalar karışık gösteriliyor.

## Lighthouse

Son kontrol:

- `/app/hazine`: Accessibility **100**, Best Practices **100**, SEO **100**
- `/app/hazine/gesi`: Accessibility **100**, Best Practices **100**, SEO **100**
- `/app/hazine/gesi` zihin ekranı: Accessibility **100**, Best Practices **100**, SEO **100**
- `/app`: Accessibility **100**, Best Practices **100**, SEO **100**
- `/`: Accessibility **100**, Best Practices **83**, SEO **100**

Not: Landing’deki OpenStreetMap karoları 256 px olduğu için "image-size-responsive" uyarısı görülebilir; ticari harita sağlayıcısına geçince çözülür. `/app/hazine` ve av detaylarında bu uyarı yok.

## Manuel akışlar

- [x] Onboarding: isim gir → ilgi alanı seç → bildirim → ana sayfa
- [x] Hazine: av özeti → 3 zihin aşaması → canlı harita → sıcak-soğuk → saha kartı → kasa şifresi → başarı
- [x] Hazine demo: adım butonları, pusula, ipucu, hedef kilidi, karışık şifre parçaları
- [x] Dört avın zihin aşamaları ve saha kartı akışı tamamlandı
- [x] Görev: cevap seç → gönder → puan artışı → başarı modalı
- [x] QR: manuel kod `YILDIZ38` → kupon + puan
- [x] Ödül: puanla kupon al → kupon QR'ı → kullanıldı işaretle
- [x] Harita: filtre, marker seçimi, yol tarifi
- [x] Marka paneli: sekmeler, mağaza tablosu, UGC, rapor toast'ları
- [x] Marka formu: doğrulama + başarı ekranı
- [x] Yasal: KVKK/koşullar sekmeleri

## Yayın kontrolleri (GitHub Pages)

- Canlı adres: `https://kadirmustafaym1-sys.github.io/bu-senin-olsun/`
- `/` → 200, başlık ve görseller yükleniyor, konsol hatası yok.
- `/bu-senin-olsun/app/hazine` ve `/bu-senin-olsun/app/hazine/gesi` → SPA `404.html` fallback ile açılıyor; **Hazine Avı** ve **Gesi’nin Kuş Evleri** ekranları geliyor.
- `images/carsi.jpg`, `images/gesi.jpg` ve `manifest.webmanifest` alt yoldan 200 dönüyor.
- GitHub Actions: `Deploy to GitHub Pages` başarılı (build + deploy).
- Not: GitHub Pages bilinmeyen yollar için HTTP 404 döndürür; uygulama `404.html` üzerinden yüklenir. Tarayıcı konsolunda bu doküman isteği için 404 görülebilir; işlevsel hata değildir.

## Bilinen sınırlar

- Kamera izni olmayan ortamda QR tarama yerine manuel kod kullanılmalı.
- Tüm veriler demo; backend yok.
- Harita OpenStreetMap; ticari lisans gerekir.
- Görsellerin bir kısmı temsili; `IMAGE_CREDITS.md` kontrol edilmeli.
