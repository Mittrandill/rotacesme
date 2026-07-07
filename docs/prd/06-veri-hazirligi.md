# PRD 06 — Veri Hazırlığı ve Seed

## İlk Yayın Veri Hedefleri

| Veri | Hedef | Seed'de |
|---|---|---|
| Bölge | 10 | 10 (Çeşme Merkez, Alaçatı, Ilıca, Dalyan, Ildırı, Germiyan, Reisdere, Şifne, Çiftlikköy, Ovacık) |
| Güzergâh | 10–20 | 8 örnek |
| Sefer saati | 50+ | 60+ örnek |
| Taksi durağı | 10+ | 6 örnek |
| Veri kaynağı | — | 3 (belediye, açık veri, işletme bildirimi) + 1 "örnek veri" kaynağı |
| Yasal metin | 1+ | 3 app_settings kaydı |

> **Önemli:** Seed'deki güzergâh/saat/taksi verileri gerçekçi ama **doğrulanmamış örnek verilerdir**; her kayıt `manual` tipli "Örnek Veri (doğrulanmamış)" kaynağına bağlanır ve `last_verified_at` boş bırakılır. Yayın öncesi gerçek verilerle değiştirilmeli veya admin panelden doğrulanmalıdır.

## Seed İçeriği (supabase/seed.sql)

### Bölgeler
MVP dokümanındaki 10 bölge, koordinatlarıyla (yaklaşık merkez noktaları).

### Veri kaynakları
1. Çeşme Belediyesi Ulaşım Sayfası (`official`, https://www.cesme.bel.tr/ulasim)
2. İzmir Açık Veri Portalı (`open_data`, https://acikveri.bizizmir.com)
3. Durak / İşletme Bildirimi (`business`)
4. Örnek Veri — doğrulanmamış (`manual`) ← seed kayıtlarının kaynağı

### Örnek güzergâhlar (8)
| Hat | Tip | Güzergâh |
|---|---|---|
| Çeşme – Alaçatı Dolmuşu | minibus | Merkez → Ilıca → Alaçatı |
| Çeşme – Ildırı Dolmuşu | minibus | Merkez → Şifne → Ildırı |
| Çeşme – Dalyan Dolmuşu | minibus | Merkez → Dalyan |
| Çeşme – Ovacık Dolmuşu | minibus | Merkez → Çiftlikköy → Ovacık |
| Alaçatı – Germiyan Dolmuşu | minibus | Alaçatı → Reisdere → Germiyan |
| 760 Çeşme – Urla | bus | Otogar → Ilıca → Zeytinler → Urla |
| 761 Çeşme – Alaçatı – Urla | bus | Otogar → Alaçatı → Urla |
| Çeşme – Ilıca Sahil Hattı | minibus | Merkez → Sahil → Ilıca Plajı |

Her güzergâh: 3–6 durak (`route_stops`), gidiş+dönüş yönlerinde yaz sezonu ağırlıklı saatler (`route_schedules`, toplam 60+ satır).

### Örnek taksi durakları (6)
Çeşme Merkez, Alaçatı, Ilıca, Dalyan, Şifne, Ovacık — her biri telefon (örnek 0232 format), çalışma saati ("07:00 – 02:00" vb.), koordinat, `permission_status: 'pending'`.

### app_settings
| key | value |
|---|---|
| `global_last_updated_at` | seed çalıştırma zamanı |
| `legal_disclaimer` | "Sefer saatleri, güzergâhlar ve iletişim bilgileri değişiklik gösterebilir. Yolculuk öncesi ilgili kurum, işletme veya durak ile teyit etmeniz önerilir." |
| `official_status_note` | "Bu uygulama bağımsız bir ulaşım rehberi uygulamasıdır. Resmi belediye veya ulaşım kurumu uygulaması değildir." |

## Yayın Öncesi Kontrol

- [ ] Örnek veriler gerçek verilerle değiştirildi veya doğrulandı (`last_verified_at` dolu)
- [ ] Taksi telefonları izinli/`public_source` durumuna çekildi
- [ ] Gizlilik politikası ve kullanım şartları gerçek metin/linklerle dolduruldu
- [ ] `global_last_updated_at` güncel
