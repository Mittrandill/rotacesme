# PRD 03 — Mobil Uygulama (apps/mobile)

## Stack

| Katman | Seçim | Not |
|---|---|---|
| Framework | Expo (güncel SDK) + React Native + TypeScript | iOS / Android / Web tek kod |
| Navigasyon | Expo Router (dosya tabanlı) | |
| Stil | `StyleSheet` + token temelli `theme.ts` | NativeWind kullanılmaz — tam tasarım kontrolü (bkz. PRD 01) |
| Veri | `@supabase/supabase-js` (anon key, sadece okuma + feedback insert) | |
| Depolama | AsyncStorage (favoriler) | Hesap yok, her şey cihazda |
| Font | `expo-font` + `@expo-google-fonts`: Sora, Figtree, IBM Plex Mono | |
| Bağlantılar | `expo-linking`: `tel:` ve harita URL'leri | |
| Form | React Hook Form + Zod (feedback formu) | |

## Ekran Ağacı (Expo Router)

```
app/
  _layout.tsx           # font yükleme, tema sağlayıcı, stack
  index.tsx             # → (tabs)/home yönlendirme
  (tabs)/
    _layout.tsx         # 5 sekmeli tab bar (Gece Rotası stili)
    home.tsx            # Ana Sayfa
    routes.tsx          # Güzergâhlar
    taxis.tsx           # Taksi
    map.tsx             # Harita
    favorites.tsx       # Favoriler
  route/[id].tsx        # Güzergâh detayı
  taxi/[id].tsx         # Taksi durağı detayı
  search.tsx            # Arama
  feedback.tsx          # Geri bildirim formu
  legal/
    sources.tsx         # Veri kaynakları
    privacy.tsx         # Gizlilik politikası
    terms.tsx           # Kullanım şartları
    disclaimer.tsx      # Sorumluluk reddi + bağımsızlık beyanı

src/
  components/           # AppHeader, SearchBar, RegionCard, QuickActionCard,
                        # RouteCard, RouteScheduleList, RouteTimeline (imza öğesi),
                        # TaxiStandCard, SegmentControl, TypeBadge, LiveBadge,
                        # EmptyState, LoadingState, ErrorState, FavoriteButton,
                        # SourceBadge, LastVerifiedText, LegalDisclaimer
  lib/                  # supabase.ts, theme.ts, linking.ts, favorites.ts, format.ts, constants.ts
  services/             # regions / routes / taxis / feedback / app-settings
  types/                # database.ts (PRD 02), app.ts
```

## Ekranlar

### Ana Sayfa (home)
Görsel hiyerarşi referans tasarımı izler:
1. Karşılama başlığı: **"Nereye gitmek istersin?"** (Sora 700, hero) + altında Canlı Rota Çizgisi motifi
2. Büyük arama kutusu (placeholder: "Alaçatı, Ilıca, Ildırı, taksi…") → `search` ekranına gider
3. Hızlı aksiyonlar (2×2 glass kart): Dolmuş Güzergâhları / Otobüs Saatleri / Taksi Durakları / Haritada Göster
4. Popüler Bölgeler (yatay kaydırmalı kartlar, `is_popular` + `sort_order`)
5. Favoriler (varsa; yatay kartlar, sol kenar mint çizgili)
6. Alt bilgi: "Son güncelleme: …" (`app_settings.global_last_updated_at`)

### Güzergâhlar (routes)
- Üstte hap segment kontrol: Tümü / Dolmuş / Otobüs / Diğer
- İkincil filtre çipleri: Yaz / Kış / Popüler hatlar / bölge
- Kart içeriği: tip rozeti, hat adı, Kalkış → Varış, ara durak sayısı, **yaklaşan ilk sefer** (mono, mint), son doğrulama, favori kalbi
- "Yaklaşan ilk sefer": cihaz saatine ve gün/sezon tipine göre `route_schedules` içinden hesaplanır (`format.ts` yardımcıları)

### Güzergâh Detayı (route/[id])
- Başlık + tip rozeti + Kalkış → Varış + tahmini süre
- **RouteTimeline** (imza öğesi): dikey durak listesi, glow'lu noktalar
- Sefer saatleri: yön (Gidiş/Dönüş) + gün tipi + sezon sekmeleri; saatler mono grid; yaklaşan sefer mint vurgulu
- Aksiyonlar: Haritada Aç, Favorilere Ekle, Hatalı Bilgi Bildir
- SourceBadge + LastVerifiedText + sabit teyit uyarısı (amber çizgili band)

### Taksi (taxis)
- Bölge filtresi çipleri
- Kart: durak adı, bölge, çalışma saati, telefon; büyük **Ara** butonu (mint, `tel:`), Haritada Aç, favori
- Detay ekranı (taxi/[id]): tüm bilgiler + ikinci telefon + izin/kaynak durumu

### Harita (map)
- Platform ayrımı:
  - `MapScreen.web.tsx`: `maplibre-gl` + ücretsiz dark stil (OpenFreeMap); glow'lu mint marker/polyline
  - `MapScreen.native.tsx`: `react-native-maps` + özel dark stil JSON
  - Geri çekilme planı (tıkanırsa): nokta listesi + "Haritada Aç" dış bağlantıları
- Gösterilenler: taksi durakları, popüler bölgeler, güzergâh kalkış noktaları; alt sheet'te seçili öğe kartı

### Favoriler (favorites)
- AsyncStorage'dan okunan `FavoriteItem[]`; güzergâh ve taksi durağı bölümleri
- Boş durum: "Henüz favorin yok. Bir güzergâhın yanındaki kalbe dokun."

### Arama (search)
- Bölge adı + hat adı + taksi durağı adı üzerinde istemci tarafı arama (veri seti küçük; tek fetch + filtre)
- Sonuçlar tip rozetiyle gruplu

### Geri Bildirim (feedback)
- RHF + Zod form: tür (`report_type` seçenekleri), mesaj, opsiyonel iletişim
- Detay ekranlarından gelindiyse `related_entity_type/id` otomatik dolar
- Başarıda teşekkür durumu; hatada açıklayıcı mesaj

### Legal
- `sources`: `data_sources` listesi + lisans notları
- `disclaimer`: sorumluluk reddi + **bağımsızlık beyanı** (`app_settings`'ten)
- `privacy`, `terms`: statik metin (ilk sürümde placeholder + harici link alanı)

## Çekirdek Yardımcılar

```ts
// lib/linking.ts
export function callPhoneNumber(phone: string) {
  const cleanPhone = phone.replace(/\s+/g, '');
  Linking.openURL(`tel:${cleanPhone}`);
}

export function openMap(latitude: number, longitude: number, label?: string) {
  const encodedLabel = encodeURIComponent(label || 'Konum');
  const url = Platform.select({
    ios: `http://maps.apple.com/?ll=${latitude},${longitude}&q=${encodedLabel}`,
    android: `geo:${latitude},${longitude}?q=${latitude},${longitude}(${encodedLabel})`,
    default: `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`,
  });
  if (url) Linking.openURL(url);
}
```

```ts
// lib/favorites.ts — AsyncStorage anahtarı: "rotacesme.favorites.v1"
export type FavoriteItem = {
  id: string;
  type: 'route' | 'taxi_stand';
  title: string;
  subtitle?: string;
  createdAt: string;
};
```

```ts
// lib/supabase.ts
import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!
);
```

## Servis Katmanı

- `regions.service.ts`: aktif bölgeler, popülerler
- `routes.service.ts`: `getRoutes()` (start/end region + source join), `getRouteById()` (stops + schedules dahil)
- `taxis.service.ts`: `getTaxiStands()` (region + source join), `getTaxiStandById()`
- `feedback.service.ts`: `createFeedback(input)`
- `app-settings.service.ts`: `getSettings()` → key/value map

Tüm servisler `is_active = true` filtreler; hata fırlatır, ekranlar ErrorState gösterir.

## Durum Yönetimi

Ek kütüphane yok: ekran bazlı `useState`/`useEffect` + basit `useFetch` hook'u (loading/error/data). Favoriler için `FavoritesContext` (AsyncStorage senkronu).

## Web Export

- `npx expo export --platform web` → `dist/` (statik)
- Vercel projesi `apps/mobile` köküyle deploy edilir (bkz. PRD 05)
