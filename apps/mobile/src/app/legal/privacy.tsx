import { AppText } from '@/components/app-text';
import { GlassCard } from '@/components/glass-card';
import { Screen } from '@/components/screen';
import { spacing } from '@/lib/theme';

export default function PrivacyScreen() {
  return (
    <Screen>
      <AppText variant="title" style={{ paddingTop: spacing.md }}>
        Gizlilik Politikası
      </AppText>

      <GlassCard>
        <AppText color="sage">
          Çeşme Rota, kullanmak için hesap açmanızı gerektirmez ve kişisel verilerinizi toplamaz. Favorileriniz yalnızca
          kendi cihazınızda saklanır; sunucularımıza gönderilmez.
        </AppText>
      </GlassCard>

      <GlassCard>
        <AppText variant="bodyStrong">Konum</AppText>
        <AppText color="sage">
          Uygulama konum izni istemez ve konumunuzu takip etmez. Haritada yön tarifi için cihazınızın harita
          uygulamasına yönlendirme yapılır.
        </AppText>
      </GlassCard>

      <GlassCard>
        <AppText variant="bodyStrong">Geri bildirim</AppText>
        <AppText color="sage">
          Bir hata bildirdiğinizde, yalnızca gönderdiğiniz mesaj ve (isteğe bağlı bıraktıysanız) iletişim bilginiz
          kaydedilir. Bu bilgi sadece bildirimi değerlendirmek için kullanılır.
        </AppText>
      </GlassCard>

      <AppText variant="caption" color="sage">
        Bu metin ilk sürüm için hazırlanmış özet bir bilgilendirmedir. Yayın öncesi tam gizlilik politikası
        eklenecektir.
      </AppText>
    </Screen>
  );
}
