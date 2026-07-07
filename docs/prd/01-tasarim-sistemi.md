# PRD 01 — Tasarım Sistemi: "Gece Rotası"

> Bu tasarım dili, referans görseldeki koyu yeşil-siyah / neon nane / glassmorphism estetiğinden türetilmiştir.
> Eski MVP dokümanındaki açık mavi (Ege mavisi) palet **kullanılmaz**.

## Konsept

Çeşme'nin gece denizi: derin yeşil-siyah zemin üzerinde parlayan bir rota çizgisi. Uygulama, gece bir sahil kasabasında yolunu arayan birine yol gösteren ışıklı bir hat gibi hissettirmeli — sakin, net, güven veren.

## 1. Renk Tokenları

### Dark (varsayılan)

| Token | Değer | Kullanım |
|---|---|---|
| `abyss` | `#0B1210` | Ana zemin (yeşile çalan siyah) |
| `deepsea` | `#12332A` | Üst gradyan, header parıltısı, hero zemin |
| `glassBg` | `rgba(236,253,245,0.06)` | Kart zemini (buzlu cam) |
| `glassBorder` | `rgba(236,253,245,0.12)` | Kart kenarlığı |
| `glassStrong` | `rgba(236,253,245,0.10)` | Vurgulu kart / aktif yüzey |
| `mint` | `#3BE8A0` | Birincil vurgu: CTA, aktif tab, rota çizgisi, canlı rozet |
| `mintDim` | `rgba(59,232,160,0.15)` | Mint arka plan tonu (rozet zemini) |
| `amber` | `#F5B341` | Dolmuş tip rengi |
| `iris` | `#8B7CF6` | Feribot tip rengi |
| `foam` | `#EDF7F2` | Birincil metin |
| `sage` | `#8FA79C` | İkincil / soluk metin |
| `coral` | `#F87171` | Hata / uyarı |
| `onMint` | `#06281B` | Mint zemin üzerindeki metin |

### Light (sistemden gelirse)

| Token | Değer | Kullanım |
|---|---|---|
| `abyss` → | `#F1F6F3` (seaglass) | Ana zemin |
| `deepsea` → | `#DFEEE7` | Hero zemin |
| `glassBg` → | `#FFFFFF` | Kart (beyaz + yumuşak yeşil gölge) |
| `glassBorder` → | `#DCE8E2` | Kart kenarlığı |
| `mint` → | `#0E9F6E` (pine) | Vurgu (kontrast için koyulaştırılmış) |
| `foam` → | `#0B1F18` (ink) | Birincil metin |
| `sage` → | `#5C6F67` | İkincil metin |
| `onMint` → | `#FFFFFF` | Mint zemin üzeri metin |

Kural: hiçbir bileşen doğrudan hex kullanmaz; tüm renkler `theme.ts` token dosyasından okunur. Tema `useColorScheme` ile sistemi izler, dark varsayılandır.

## 2. Tipografi

| Rol | Font | Ağırlık | Kullanım |
|---|---|---|---|
| Display | **Sora** | 600 / 700 | Karşılama başlığı, ekran başlıkları, hat adları |
| Body | **Figtree** | 400 / 500 / 600 | Kart içerikleri, açıklamalar, buton etiketleri |
| Data | **IBM Plex Mono** | 500 | Sefer saatleri, hat numaraları (ulaşım panosu hissi) |

Ölçek (mobil):

| Stil | Boyut / Satır | Font |
|---|---|---|
| `hero` | 32 / 38 | Sora 700 |
| `title` | 24 / 30 | Sora 600 |
| `heading` | 18 / 24 | Sora 600 |
| `body` | 16 / 22 | Figtree 400 |
| `bodyStrong` | 16 / 22 | Figtree 600 |
| `caption` | 13 / 18 | Figtree 500 |
| `time` | 16 / 20 | IBM Plex Mono 500 |
| `timeLarge` | 28 / 32 | IBM Plex Mono 500 |

Erişilebilirlik: body asla 16px altına düşmez; dokunma hedefleri min. 48×48; kontrast WCAG AA.

## 3. İmza Öğesi: "Canlı Rota Çizgisi"

Uygulamanın hatırlanacak tek öğesi — parlayan nane yeşili rota çizgisi + durak noktaları motifi:

1. **Güzergâh detayı**: dikey durak zaman çizelgesi; aktif/seçili durak glow'lu dolu nokta, geçmiş duraklar soluk, gelecek duraklar boş halka (referans görseldeki gibi).
2. **Ana sayfa hero**: başlığın altında ince, uçları noktalı akan çizgi motifi.
3. **Favori kartları**: sol kenarda 3px mint çizgi.
4. **Harita**: glow efektli mint polyline.

Glow tekniği: RN'de `shadowColor: mint + shadowRadius`, web'de `boxShadow: 0 0 12px rgba(59,232,160,0.5)`. Geri kalan her yüzey sessiz ve disiplinli; ekstra dekorasyon eklenmez.

## 4. Bileşen Dili

| Bileşen | Kurallar |
|---|---|
| **Kart** | 20px radius, `glassBg` zemin, 1px `glassBorder`, 16px iç boşluk |
| **Segment kontrol** | Hap biçimli (`radius: 999`), aktif segment mint dolgu + `onMint` metin (görseldeki ESHOT/DOLMUŞ gibi) |
| **Tab bar** | 5 sekme; aktif sekmenin üstünde kısa mint çizgi, ikon+etiket mint; pasifler `sage` |
| **Buton (birincil)** | Mint dolgu, `onMint` metin, 999 radius, min 52px yükseklik |
| **Buton (ikincil)** | `glassStrong` zemin, `foam` metin, 1px `glassBorder` |
| **Tip rozeti** | Yuvarlak renkli zemin + ikon: mint=otobüs, amber=dolmuş, iris=feribot, foam/glass=taksi |
| **Canlı rozet** | `mintDim` zemin, mint metin, sol tarafta dolu mint nokta ("live" hissi) |
| **Arama kutusu** | Büyük (56px), `glassStrong` zemin, belirgin placeholder |
| **Kaynak rozeti** | `caption` stilde, `sage` renk, kaynak adı + son doğrulama tarihi |
| **Uyarı bandı** | `glassBg` zemin, `amber` sol çizgi, sabit teyit metni |

## 5. Yerleşim ve Boşluk

- Boşluk ölçeği: 4 / 8 / 12 / 16 / 20 / 24 / 32
- Ekran yatay padding: 20
- Kartlar arası: 12
- Bölümler arası: 32
- Zemin: `abyss` düz renk + ekran üstünde `deepsea → transparent` dikey gradyan (yalnızca hero bölgesinde)

## 6. Hareket

Az ve amaçlı:
- Ekran girişinde kart listesi 150ms stagger fade+8px yukarı kayma
- Canlı Rota Çizgisi'nde aktif durak noktasının yumuşak nabız (pulse) animasyonu — imza öğesinin tek hareketi
- `prefers-reduced-motion` / RN `AccessibilityInfo.isReduceMotionEnabled` durumunda tüm animasyonlar kapalı

## 7. Yazım Dili (Copy)

- Konuşma dili, samimi ama net: "Nereye gitmek istersin?"
- Butonlar eylemi söyler: "Ara", "Haritada Aç", "Bildir" — asla "Gönder/Tamam" belirsizliği
- Hata mesajları ne olduğunu ve ne yapılacağını söyler: "Sefer saatleri yüklenemedi. İnterneti kontrol edip tekrar dene."
- Boş ekranlar eyleme davet eder: "Henüz favorin yok. Bir güzergâhın yanındaki kalbe dokun."
- Sabit teyit metni (her güzergâh/taksi detayında): *"Sefer saatleri, güzergâhlar ve iletişim bilgileri değişiklik gösterebilir. Yolculuk öncesi ilgili kurum, işletme veya durak ile teyit etmeniz önerilir."*

## 8. Admin Panel Uyarlaması

Aynı dil, masaüstü yoğunluğunda: koyu sidebar (`abyss`), içerik alanı `#0E1714`, mint vurgular, shadcn/ui tema değişkenleri (CSS variables) bu tokenlara bağlanır. Tablolar `Figtree`, sayısal hücreler `IBM Plex Mono`.
