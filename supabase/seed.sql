-- Çeşme Rota — seed verisi (bkz. docs/prd/06-veri-hazirligi.md)
-- DİKKAT: Güzergâh, saat ve taksi verileri GERÇEKÇİ AMA DOĞRULANMAMIŞ örneklerdir.
-- Yayın öncesi gerçek verilerle değiştirilmeli veya admin panelden doğrulanmalıdır.

-- 1) Bölgeler
insert into public.regions (name, slug, is_popular, sort_order, latitude, longitude) values
('Çeşme Merkez', 'cesme-merkez', true, 1, 38.3236000, 26.3025000),
('Alaçatı', 'alacati', true, 2, 38.2822000, 26.3752000),
('Ilıca', 'ilica', true, 3, 38.3121000, 26.3407000),
('Dalyan', 'dalyan', true, 4, 38.3454000, 26.2954000),
('Ildırı', 'ildiri', true, 5, 38.3844000, 26.4749000),
('Germiyan', 'germiyan', true, 6, 38.2497000, 26.4551000),
('Reisdere', 'reisdere', false, 7, 38.2688000, 26.4249000),
('Şifne', 'sifne', false, 8, 38.3400000, 26.3670000),
('Çiftlikköy', 'ciftlikkoy', false, 9, 38.2926000, 26.2854000),
('Ovacık', 'ovacik', false, 10, 38.2760000, 26.3305000);

-- 2) Veri kaynakları
insert into public.data_sources (name, source_type, url, description) values
('Çeşme Belediyesi Ulaşım Sayfası', 'official', 'https://www.cesme.bel.tr/ulasim', 'Çeşme bölgesi ulaşım bilgileri'),
('İzmir Açık Veri Portalı', 'open_data', 'https://acikveri.bizizmir.com', 'İzmir Büyükşehir Belediyesi açık veri kaynağı'),
('Durak / İşletme Bildirimi', 'business', null, 'Taksi durağı veya ulaşım işletmesi tarafından bildirilen bilgiler'),
('Örnek Veri (doğrulanmamış)', 'manual', null, 'Geliştirme amaçlı örnek kayıtlar; yayın öncesi doğrulanmalı veya değiştirilmelidir');

-- 3) Uygulama ayarları
insert into public.app_settings (key, value, description) values
('global_last_updated_at', now()::text, 'Uygulamadaki ulaşım bilgilerinin genel son güncelleme tarihi'),
('legal_disclaimer', 'Sefer saatleri, güzergâhlar ve iletişim bilgileri değişiklik gösterebilir. Yolculuk öncesi ilgili kurum, işletme veya durak ile teyit etmeniz önerilir.', 'Genel sorumluluk reddi metni'),
('official_status_note', 'Bu uygulama bağımsız bir ulaşım rehberi uygulamasıdır. Resmi belediye veya ulaşım kurumu uygulaması değildir.', 'Resmi kurum uygulaması olmadığına dair açıklama');

-- 4) Güzergâhlar
insert into public.routes (title, slug, transport_type, start_region_id, end_region_id, description, estimated_duration_minutes, source_id, is_featured) values
('Çeşme – Alaçatı Dolmuşu', 'cesme-alacati-dolmus', 'minibus',
 (select id from public.regions where slug = 'cesme-merkez'),
 (select id from public.regions where slug = 'alacati'),
 'Çeşme Merkez''den Ilıca üzerinden Alaçatı''ya dolmuş hattı.', 25,
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), true),
('Çeşme – Ildırı Dolmuşu', 'cesme-ildiri-dolmus', 'minibus',
 (select id from public.regions where slug = 'cesme-merkez'),
 (select id from public.regions where slug = 'ildiri'),
 'Çeşme Merkez''den Şifne üzerinden Ildırı''ya dolmuş hattı.', 35,
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), false),
('Çeşme – Dalyan Dolmuşu', 'cesme-dalyan-dolmus', 'minibus',
 (select id from public.regions where slug = 'cesme-merkez'),
 (select id from public.regions where slug = 'dalyan'),
 'Çeşme Merkez ile Dalyan arasında çalışan dolmuş hattı.', 15,
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), false),
('Çeşme – Ovacık Dolmuşu', 'cesme-ovacik-dolmus', 'minibus',
 (select id from public.regions where slug = 'cesme-merkez'),
 (select id from public.regions where slug = 'ovacik'),
 'Çeşme Merkez''den Çiftlikköy üzerinden Ovacık''a dolmuş hattı.', 20,
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), false),
('Alaçatı – Germiyan Dolmuşu', 'alacati-germiyan-dolmus', 'minibus',
 (select id from public.regions where slug = 'alacati'),
 (select id from public.regions where slug = 'germiyan'),
 'Alaçatı''dan Reisdere üzerinden Germiyan''a dolmuş hattı.', 25,
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), false),
('760 Çeşme – Urla', '760-cesme-urla', 'bus',
 (select id from public.regions where slug = 'cesme-merkez'),
 null,
 'Çeşme Otogar''dan Ilıca ve Zeytinler üzerinden Urla''ya ESHOT hattı.', 55,
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), true),
('761 Çeşme – Alaçatı – Urla', '761-cesme-alacati-urla', 'bus',
 (select id from public.regions where slug = 'cesme-merkez'),
 null,
 'Çeşme Otogar''dan Alaçatı üzerinden Urla''ya ESHOT hattı.', 65,
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), false),
('Çeşme – Ilıca Sahil Hattı', 'cesme-ilica-sahil', 'minibus',
 (select id from public.regions where slug = 'cesme-merkez'),
 (select id from public.regions where slug = 'ilica'),
 'Sahil boyunca Ilıca Plajı''na giden dolmuş hattı.', 15,
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), true);

-- 5) Güzergâh durakları
insert into public.route_stops (route_id, region_id, stop_name, stop_order, latitude, longitude) values
-- Çeşme – Alaçatı
((select id from public.routes where slug = 'cesme-alacati-dolmus'), (select id from public.regions where slug = 'cesme-merkez'), 'Çeşme Otogar', 1, 38.3200000, 26.3110000),
((select id from public.routes where slug = 'cesme-alacati-dolmus'), (select id from public.regions where slug = 'ilica'), 'Ilıca Plajı', 2, 38.3121000, 26.3407000),
((select id from public.routes where slug = 'cesme-alacati-dolmus'), (select id from public.regions where slug = 'sifne'), 'Şifne Kavşağı', 3, 38.3260000, 26.3560000),
((select id from public.routes where slug = 'cesme-alacati-dolmus'), (select id from public.regions where slug = 'alacati'), 'Alaçatı Çarşı', 4, 38.2822000, 26.3752000),
-- Çeşme – Ildırı
((select id from public.routes where slug = 'cesme-ildiri-dolmus'), (select id from public.regions where slug = 'cesme-merkez'), 'Çeşme Otogar', 1, 38.3200000, 26.3110000),
((select id from public.routes where slug = 'cesme-ildiri-dolmus'), (select id from public.regions where slug = 'sifne'), 'Şifne Merkez', 2, 38.3400000, 26.3670000),
((select id from public.routes where slug = 'cesme-ildiri-dolmus'), (select id from public.regions where slug = 'ildiri'), 'Ildırı Köy Meydanı', 3, 38.3844000, 26.4749000),
-- Çeşme – Dalyan
((select id from public.routes where slug = 'cesme-dalyan-dolmus'), (select id from public.regions where slug = 'cesme-merkez'), 'Çeşme Merkez (İskele)', 1, 38.3236000, 26.3025000),
((select id from public.routes where slug = 'cesme-dalyan-dolmus'), (select id from public.regions where slug = 'dalyan'), 'Dalyan Marina', 2, 38.3454000, 26.2954000),
-- Çeşme – Ovacık
((select id from public.routes where slug = 'cesme-ovacik-dolmus'), (select id from public.regions where slug = 'cesme-merkez'), 'Çeşme Otogar', 1, 38.3200000, 26.3110000),
((select id from public.routes where slug = 'cesme-ovacik-dolmus'), (select id from public.regions where slug = 'ciftlikkoy'), 'Çiftlikköy Meydan', 2, 38.2926000, 26.2854000),
((select id from public.routes where slug = 'cesme-ovacik-dolmus'), (select id from public.regions where slug = 'ovacik'), 'Ovacık Köyiçi', 3, 38.2760000, 26.3305000),
-- Alaçatı – Germiyan
((select id from public.routes where slug = 'alacati-germiyan-dolmus'), (select id from public.regions where slug = 'alacati'), 'Alaçatı Pazaryeri', 1, 38.2830000, 26.3730000),
((select id from public.routes where slug = 'alacati-germiyan-dolmus'), (select id from public.regions where slug = 'reisdere'), 'Reisdere Merkez', 2, 38.2688000, 26.4249000),
((select id from public.routes where slug = 'alacati-germiyan-dolmus'), (select id from public.regions where slug = 'germiyan'), 'Germiyan Köy Kahvesi', 3, 38.2497000, 26.4551000),
-- 760
((select id from public.routes where slug = '760-cesme-urla'), (select id from public.regions where slug = 'cesme-merkez'), 'Çeşme Otogar', 1, 38.3200000, 26.3110000),
((select id from public.routes where slug = '760-cesme-urla'), (select id from public.regions where slug = 'ilica'), 'Ilıca', 2, 38.3121000, 26.3407000),
((select id from public.routes where slug = '760-cesme-urla'), null, 'Zeytinler', 3, 38.3070000, 26.4630000),
((select id from public.routes where slug = '760-cesme-urla'), null, 'Urla İskele', 4, 38.3620000, 26.7730000),
-- 761
((select id from public.routes where slug = '761-cesme-alacati-urla'), (select id from public.regions where slug = 'cesme-merkez'), 'Çeşme Otogar', 1, 38.3200000, 26.3110000),
((select id from public.routes where slug = '761-cesme-alacati-urla'), (select id from public.regions where slug = 'alacati'), 'Alaçatı', 2, 38.2822000, 26.3752000),
((select id from public.routes where slug = '761-cesme-alacati-urla'), null, 'Urla Merkez', 3, 38.3620000, 26.7650000),
-- Sahil hattı
((select id from public.routes where slug = 'cesme-ilica-sahil'), (select id from public.regions where slug = 'cesme-merkez'), 'Çeşme Merkez (İskele)', 1, 38.3236000, 26.3025000),
((select id from public.routes where slug = 'cesme-ilica-sahil'), null, 'Sahil (Ayayorgi Kavşağı)', 2, 38.3300000, 26.3200000),
((select id from public.routes where slug = 'cesme-ilica-sahil'), (select id from public.regions where slug = 'ilica'), 'Ilıca Plajı', 3, 38.3121000, 26.3407000);

-- 6) Sefer saatleri (yaz sezonu ağırlıklı örnekler)
-- Çeşme – Alaçatı: yaz, her gün, 30 dk arayla (kısaltılmış örnek set)
insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-alacati-dolmus'), 'outbound', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['07:00','07:30','08:00','08:30','09:00','10:00','11:00','12:00','14:00','16:00','18:00','20:00','22:00']) as t;

insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-alacati-dolmus'), 'return', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['07:30','08:00','08:30','09:00','09:30','10:30','11:30','12:30','14:30','16:30','18:30','20:30','22:30']) as t;

-- Çeşme – Ildırı: yaz, her gün
insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-ildiri-dolmus'), 'outbound', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['08:00','10:00','12:00','15:00','18:00']) as t;

insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-ildiri-dolmus'), 'return', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['08:45','10:45','12:45','15:45','18:45']) as t;

-- Çeşme – Dalyan: yaz, her gün
insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-dalyan-dolmus'), 'outbound', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['08:00','09:00','10:00','11:00','12:00','13:00','15:00','17:00','19:00','21:00']) as t;

insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-dalyan-dolmus'), 'return', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['08:20','09:20','10:20','11:20','12:20','13:20','15:20','17:20','19:20','21:20']) as t;

-- Çeşme – Ovacık: yaz, hafta içi
insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-ovacik-dolmus'), 'outbound', 'weekday', 'all_year', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['07:30','09:30','12:30','16:30','19:30']) as t;

insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-ovacik-dolmus'), 'return', 'weekday', 'all_year', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['08:00','10:00','13:00','17:00','20:00']) as t;

-- Alaçatı – Germiyan: yaz, her gün
insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'alacati-germiyan-dolmus'), 'outbound', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['09:00','12:00','16:00','19:00']) as t;

insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'alacati-germiyan-dolmus'), 'return', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['09:40','12:40','16:40','19:40']) as t;

-- 760: tüm yıl, her gün
insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = '760-cesme-urla'), 'outbound', 'all', 'all_year', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['06:30','08:30','10:30','12:30','14:30','16:30','18:30','20:30']) as t;

insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = '760-cesme-urla'), 'return', 'all', 'all_year', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['07:30','09:30','11:30','13:30','15:30','17:30','19:30','21:30']) as t;

-- 761: tüm yıl, her gün
insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = '761-cesme-alacati-urla'), 'outbound', 'all', 'all_year', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['07:00','11:00','15:00','19:00']) as t;

insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = '761-cesme-alacati-urla'), 'return', 'all', 'all_year', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['08:30','12:30','16:30','20:30']) as t;

-- Sahil hattı: yalnız yaz, her gün, sık
insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-ilica-sahil'), 'outbound', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['09:00','09:45','10:30','11:15','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00']) as t;

insert into public.route_schedules (route_id, direction, day_type, season_type, departure_time, source_id)
select (select id from public.routes where slug = 'cesme-ilica-sahil'), 'return', 'all', 'summer', t::time,
       (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)')
from unnest(array['09:20','10:05','10:50','11:35','12:20','13:20','14:20','15:20','16:20','17:20','18:20','19:20']) as t;

-- 7) Taksi durakları (örnek; telefonlar kurgusaldır)
insert into public.taxi_stands (name, slug, region_id, phone, address, working_hours, latitude, longitude, permission_status, source_id, is_featured) values
('Çeşme Merkez Taksi', 'cesme-merkez-taksi',
 (select id from public.regions where slug = 'cesme-merkez'),
 '0232 000 00 01', 'Çeşme İskele Meydanı', '24 saat', 38.3236000, 26.3025000, 'pending',
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), true),
('Alaçatı Taksi Durağı', 'alacati-taksi',
 (select id from public.regions where slug = 'alacati'),
 '0232 000 00 02', 'Alaçatı Çarşı Girişi', '07:00 – 02:00', 38.2822000, 26.3752000, 'pending',
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), true),
('Ilıca Plaj Taksi', 'ilica-taksi',
 (select id from public.regions where slug = 'ilica'),
 '0232 000 00 03', 'Ilıca Plajı Girişi', '08:00 – 24:00', 38.3121000, 26.3407000, 'pending',
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), false),
('Dalyan Marina Taksi', 'dalyan-taksi',
 (select id from public.regions where slug = 'dalyan'),
 '0232 000 00 04', 'Dalyan Marina', '08:00 – 24:00', 38.3454000, 26.2954000, 'pending',
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), false),
('Şifne Taksi', 'sifne-taksi',
 (select id from public.regions where slug = 'sifne'),
 '0232 000 00 05', 'Şifne Kaplıca Yolu', '08:00 – 22:00', 38.3400000, 26.3670000, 'pending',
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), false),
('Ovacık Taksi', 'ovacik-taksi',
 (select id from public.regions where slug = 'ovacik'),
 '0232 000 00 06', 'Ovacık Köyiçi', '08:00 – 22:00', 38.2760000, 26.3305000, 'pending',
 (select id from public.data_sources where name = 'Örnek Veri (doğrulanmamış)'), false);
