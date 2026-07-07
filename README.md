# Çeşme Rota

Çeşme bölgesindeki dolmuş, otobüs, taksi durağı ve ulaşım güzergâhı bilgilerini sunan bağımsız ulaşım rehberi. Resmi belediye veya ulaşım kurumu uygulaması değildir.

## Yapı

```
apps/
  mobile/     # Expo + React Native + expo-router (iOS / Android / Web)
  admin/      # Next.js admin paneli (veri yönetimi)
supabase/
  migrations/ # PostgreSQL şema + RLS
  seed.sql    # Örnek veri
docs/prd/     # Ürün gereksinim dokümanları (00–06)
```

## Geliştirme

```bash
npm install

# Mobil (web önizleme)
npm run dev:mobile

# Admin panel
npm run dev:admin
```

Env değişkenleri: her app'in kökündeki `.env.example` dosyasını kopyalayıp Supabase anahtarlarınızı girin.

## Dokümanlar

| PRD | İçerik |
|---|---|
| [00 — Genel Bakış](docs/prd/00-genel-bakis.md) | Kapsam, ilkeler, kabul kriterleri |
| [01 — Tasarım Sistemi](docs/prd/01-tasarim-sistemi.md) | "Gece Rotası" tasarım dili |
| [02 — Veritabanı](docs/prd/02-veritabani.md) | Supabase şeması + RLS |
| [03 — Mobil Uygulama](docs/prd/03-mobil-uygulama.md) | Ekranlar ve mimari |
| [04 — Admin Panel](docs/prd/04-admin-panel.md) | Yönetim paneli |
| [05 — Deployment](docs/prd/05-deployment.md) | Vercel + GitHub akışı |
| [06 — Veri Hazırlığı](docs/prd/06-veri-hazirligi.md) | Seed ve yayın veri hedefleri |

## Deploy

İki Vercel projesi: `rotacesme` (mobil web export, root `apps/mobile`) ve `rotacesme-admin` (Next.js, root `apps/admin`). Detay: [PRD 05](docs/prd/05-deployment.md).
