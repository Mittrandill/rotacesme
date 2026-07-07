# PRD 00 — Genel Bakış

## Ürün

**Çeşme Rota** — Çeşme bölgesindeki dolmuş, otobüs, taksi durağı ve ulaşım güzergâhı bilgilerini sade, hızlı ve güvenilir biçimde sunan bağımsız bir ulaşım rehberi uygulaması.

- Mobil uygulama: Expo / React Native (iOS, Android, Web)
- Admin paneli: Next.js (veri yönetimi)
- Backend: Supabase (PostgreSQL + Auth + RLS)
- Dağıtım: GitHub (`Mittrandill/rotacesme`) + Vercel (mobil web export + admin)

## MVP Kapsamı

MVP yalnızca **bilgi sunar**:

| Var | Yok |
|---|---|
| Ulaşım güzergâhları | Taksi çağırma |
| Sefer saatleri | Online ödeme / bilet satışı |
| Taksi durakları | Komisyon |
| Telefonla arama (`tel:`) | Şoför paneli |
| Haritada gösterme | Canlı araç takibi |
| Favoriler (cihazda, hesapsız) | Zorunlu kullanıcı hesabı |
| Geri bildirim / hata bildirimi | |
| Veri kaynakları + yasal açıklama | |

## Temel İlkeler

1. **2 dokunuş kuralı**: Kullanıcı uygulamayı açtıktan sonra en fazla 2 dokunuşta aradığı bilgiye ulaşmalı.
2. **Hesapsız çalışır**: Konum izni ve kullanıcı hesabı olmadan tüm özellikler kullanılabilir.
3. **Şeffaflık**: Her ulaşım bilgisinde kaynak ve/veya son doğrulama tarihi gösterilir.
4. **Bağımsızlık beyanı**: Uygulamanın resmi belediye/kurum uygulaması olmadığı açıkça belirtilir.
5. **Erişilebilirlik**: Yaşlı kullanıcılar dahil herkes rahat kullanabilmeli — büyük dokunma hedefleri, okunaklı yazı, yüksek kontrast.

## Kabul Kriterleri (MVP tamam sayılır eğer)

- [ ] Ana sayfa açılır.
- [ ] Kullanıcı bölge veya güzergâh arayabilir.
- [ ] Kullanıcı güzergâh listesini görebilir.
- [ ] Kullanıcı güzergâh detayında durakları ve sefer saatlerini görebilir.
- [ ] Kullanıcı taksi duraklarını görebilir.
- [ ] Kullanıcı taksi durağını tek dokunuşla arayabilir.
- [ ] Kullanıcı taksi durağını haritada açabilir.
- [ ] Kullanıcı güzergâh veya taksi durağını favorilere ekleyebilir.
- [ ] Kullanıcı hatalı bilgi bildirimi gönderebilir.
- [ ] Uygulama konum izni olmadan çalışır.
- [ ] Uygulamada veri kaynakları sayfası vardır.
- [ ] Uygulamada resmi kurum uygulaması olmadığı açıkça belirtilir.
- [ ] Her ulaşım bilgisinde son doğrulama veya kaynak bilgisi gösterilir.

## Doküman Haritası

| PRD | İçerik |
|---|---|
| [01 — Tasarım Sistemi](01-tasarim-sistemi.md) | "Gece Rotası" tasarım dili: renk, tipografi, bileşenler |
| [02 — Veritabanı](02-veritabani.md) | Supabase şeması, RLS politikaları, tipler |
| [03 — Mobil Uygulama](03-mobil-uygulama.md) | Ekranlar, navigasyon, servis katmanı |
| [04 — Admin Panel](04-admin-panel.md) | Yönetim sayfaları ve akışları |
| [05 — Deployment](05-deployment.md) | GitHub, Vercel, env yönetimi |
| [06 — Veri Hazırlığı](06-veri-hazirligi.md) | Seed verisi ve ilk yayın veri hedefleri |
