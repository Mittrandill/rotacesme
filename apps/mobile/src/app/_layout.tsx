import { Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold } from '@expo-google-fonts/figtree';
import { IBMPlexMono_500Medium } from '@expo-google-fonts/ibm-plex-mono';
import { Sora_600SemiBold, Sora_700Bold } from '@expo-google-fonts/sora';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';

import { FavoritesProvider } from '@/lib/favorites';
import { useTheme } from '@/lib/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { colors, isDark } = useTheme();
  const [fontsLoaded] = useFonts({
    Sora_600SemiBold,
    Sora_700Bold,
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    IBMPlexMono_500Medium,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: colors.abyss }} />;
  }

  return (
    <FavoritesProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.abyss },
          headerTintColor: colors.foam,
          headerTitleStyle: { fontFamily: 'Sora_600SemiBold' },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.abyss },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="route/[id]" options={{ title: 'Güzergâh' }} />
        <Stack.Screen name="taxi/[id]" options={{ title: 'Taksi Durağı' }} />
        <Stack.Screen name="search" options={{ title: 'Ara' }} />
        <Stack.Screen name="feedback" options={{ title: 'Bilgi Hatası Bildir' }} />
        <Stack.Screen name="legal/sources" options={{ title: 'Veri Kaynakları' }} />
        <Stack.Screen name="legal/disclaimer" options={{ title: 'Yasal Açıklama' }} />
        <Stack.Screen name="legal/privacy" options={{ title: 'Gizlilik Politikası' }} />
        <Stack.Screen name="legal/terms" options={{ title: 'Kullanım Şartları' }} />
      </Stack>
    </FavoritesProvider>
  );
}
