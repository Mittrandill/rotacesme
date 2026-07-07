# PRD 04 — Admin Panel (apps/admin)

## Stack

| Katman | Seçim |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Stil | Tailwind CSS + shadcn/ui (tema değişkenleri Gece Rotası tokenlarına bağlı) |
| Auth | Supabase Auth (`@supabase/ssr`, cookie tabanlı) |
| Veri | Supabase JS (RLS: `is_admin()` üzerinden yazma yetkisi) |
| Form | React Hook Form + Zod |

## Yetkilendirme Modeli

1. Admin kullanıcı Supabase Auth'ta oluşturulur (e-posta + şifre).
2. `admin_users` tablosuna `user_id` eklenir (SQL ile, ilk kurulumda elle).
3. Middleware: oturum yoksa `/login`'e yönlendirir; oturum var ama `admin_users`'ta değilse "yetkisiz" ekranı.
4. Tüm yazma işlemleri RLS'e güvenir; service role key **kullanılmaz** (client + server yalnızca anon key + kullanıcı oturumu).

## Sayfa Ağacı

```
app/
  login/page.tsx              # e-posta + şifre girişi
  admin/
    layout.tsx                # koyu sidebar + üst bar, oturum kontrolü
    page.tsx                  # Dashboard: kayıt sayıları, yeni feedback sayısı,
                              # son doğrulaması eski kayıtlar uyarısı
    regions/                  # liste + new + [id]/edit
    routes/                   # liste + new + [id]/edit
                              # edit içinde: duraklar (sıralı) ve sefer saatleri
                              # alt bölümleri (inline ekleme/silme)
    schedules/                # tüm saatler tablo görünümü + new + [id]/edit
    taxi-stands/              # liste + new + [id]/edit
    data-sources/             # liste + new + [id]/edit
    feedback/                 # liste (durum filtresi) + [id] detay
    settings/page.tsx         # app_settings key/value düzenleme
```

## MVP Özellikleri

- [ ] Giriş / çıkış
- [ ] Bölge CRUD (aktif/pasif, popüler, sıralama)
- [ ] Güzergâh CRUD + güzergâha durak ekleme (sürükle yerine `stop_order` sayı alanı) + sefer saati ekleme
- [ ] Sefer saatlerinde çoklu ekleme kolaylığı: "07:00, 07:30, 08:00" gibi virgüllü saat listesi girişi → çok satır insert
- [ ] Taksi durağı CRUD (izin durumu alanıyla)
- [ ] Veri kaynağı CRUD
- [ ] Geri bildirim listesi: durum değiştirme (new → reviewing → resolved/rejected), admin notu
- [ ] `last_verified_at` alanını tek tıkla "şimdi" yapma butonu (liste satırlarında)
- [ ] Ayarlar: `global_last_updated_at`, `legal_disclaimer`, `official_status_note` düzenleme

## Liste Sayfası Kalıbı

Tüm CRUD listeleri aynı kalıbı izler:
- shadcn `Table` + arama kutusu + aktif/pasif filtresi
- Satır aksiyonları: Düzenle, Aktif/Pasif değiştir, "Şimdi doğrulandı" (uygun tablolarda)
- Üstte "Yeni ekle" birincil buton (mint)

## Tasarım

PRD 01 §8: koyu sidebar `abyss`, içerik `#0E1714`, mint vurgular, tablo sayısal hücreleri IBM Plex Mono. Login sayfası mobil uygulamayla aynı hero diline sahiptir (marka tutarlılığı).
