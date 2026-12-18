# Bu Senin Olsun — Kayseri Şehir Oyunu

Kayseri'de geçen, hazine avı + sıcak-soğuk mekaniği olan mobil öncelikli şehir oyunu prototipi.

- **Canlı:** https://kadirmustafaym1-sys.github.io/bu-senin-olsun/
- **Uygulama kaynağı:** [`app/`](app/)
- **Teknoloji:** React 18, TypeScript, Vite, Leaflet/OpenStreetMap, Framer Motion
- **Durum:** Ön yüz prototipi; veriler tarayıcıda (localStorage) tutulur, backend yoktur.

## Yerel çalıştırma

```bash
cd app
npm install
npm run dev
```

## Yayınlama

GitHub Pages üzerinde `/bu-senin-olsun/` alt yoluyla yayınlanır. `main` dalına push veya manuel `gh workflow run deploy.yml` GitHub Actions ile build + deploy başlatır.


Son yayın: 2026-12-18
