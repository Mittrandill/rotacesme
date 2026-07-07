# PRD 05 — Deployment (GitHub + Vercel)

## Repo

- Monorepo (npm workspaces): `apps/mobile`, `apps/admin`, `supabase/`, `docs/`
- Remote: `https://github.com/Mittrandill/rotacesme.git`, ana dal `main`
- `.gitignore`: `node_modules`, `.expo`, `dist`, `.next`, `.env*` (env dosyaları asla commit edilmez; `.env.example` edilir)

## Vercel Projeleri

| Proje | Root Directory | Build | Output | Framework |
|---|---|---|---|---|
| `rotacesme` (mobil web) | `apps/mobile` | `npx expo export --platform web` | `dist` | Other (static) |
| `rotacesme-admin` | `apps/admin` | varsayılan | varsayılan | Next.js |

Mobil web projesi SPA olduğu için tüm yollar `index.html`'e rewrite edilir (`vercel.json` içinde `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` — expo export çıktısı çok sayfalıysa gerekmez, kontrol edilir).

## Environment Değişkenleri

| Değişken | Nerede | Not |
|---|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | apps/mobile (.env + Vercel) | Public — anon erişim |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | apps/mobile (.env + Vercel) | Public |
| `NEXT_PUBLIC_SUPABASE_URL` | apps/admin (.env.local + Vercel) | Public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | apps/admin (.env.local + Vercel) | Public |

Service role key hiçbir uygulamada kullanılmaz ve hiçbir yere yazılmaz.

## Akış

1. `git init` → ilk commit (PRD + scaffold) → `git remote add origin …` → `git push -u origin main`
2. Supabase projesi oluştur → migration + seed uygula → anahtarları al
3. Lokal `.env` dosyaları + `.env.example` oluştur
4. `npm i -g vercel` → her app için `vercel link` (ayrı projeler) → `vercel env add`
5. Önce preview deploy → tarayıcıda doğrula → production
6. Sonraki deploylar GitHub push ile otomatik (Vercel Git entegrasyonu bağlanınca)

## Doğrulama Kontrol Listesi

- [ ] `expo export` hatasız; `dist/` Vercel'de açılıyor, tüm sekmeler çalışıyor
- [ ] Admin build hatasız; login → CRUD → mobil tarafta veri görünüyor
- [ ] RLS: anon istekle pasif kayıt gelmiyor, yazma reddediliyor (feedback insert hariç)
- [ ] Env değişkenleri yalnızca public anahtarlar; repoda `.env` yok
- [ ] PRD 00 kabul kriterleri işaretlendi
