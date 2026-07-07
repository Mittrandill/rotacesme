import { AppText } from '@/components/app-text';
import { GlassCard } from '@/components/glass-card';
import { Screen } from '@/components/screen';
import { spacing } from '@/lib/theme';

export default function TermsScreen() {
  return (
    <Screen>
      <AppText variant="title" style={{ paddingTop: spacing.md }}>
        Kullanım Şartları
      </AppText>

      <GlassCard>
        <AppText color="sage">
          Çeşme Rota bilgi amaçlı bir ulaşım rehberidir. Sunulan sefer saatleri, güzergâhlar ve iletişim bilgileri
          değişebilir ve hatalı olabilir. Bilgilerin doğruluğu garanti edilmez.
        </AppText>
      </GlassCard>

      <GlassCard>
        <AppText variant="bodyStrong">Sorumluluk</AppText>
        <AppText color="sage">
          Yolculuk planınızı yapmadan önce ilgili kurum, işletme veya durak ile teyit etmeniz önerilir. Uygulamadaki
          bilgilere dayanarak yapılan yolculuklardan doğabilecek aksaklıklardan uygulama sorumlu tutulamaz.
        </AppText>
      </GlassCard>

      <GlassCard>
        <AppText variant="bodyStrong">İçerik</AppText>
        <AppText color="sage">
          Taksi durağı ve işletme bilgileri kamuya açık kaynaklardan veya işletme bildirimlerinden derlenir. Bilginizin
          kaldırılmasını isterseniz geri bildirim ekranından bize ulaşabilirsiniz.
        </AppText>
      </GlassCard>

      <AppText variant="caption" color="sage">
        Bu metin ilk sürüm için hazırlanmış özet bir bilgilendirmedir. Yayın öncesi tam kullanım şartları eklenecektir.
      </AppText>
    </Screen>
  );
}
