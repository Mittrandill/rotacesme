import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { StyleSheet, View, type ColorValue } from 'react-native';

import { useTheme } from '@/lib/theme';

type IconName = keyof typeof Ionicons.glyphMap;

/** Aktif sekmenin üstünde kısa mint çizgi (PRD 01 §4). */
function TabIcon({ name, color, focused, mint }: { name: IconName; color: ColorValue; focused: boolean; mint: string }) {
  return (
    <View style={styles.iconWrap}>
      <View style={[styles.indicator, focused && { backgroundColor: mint }]} />
      <Ionicons name={name} size={24} color={color} />
    </View>
  );
}

export default function TabsLayout() {
  const { colors } = useTheme();

  const screens: { name: string; title: string; icon: IconName }[] = [
    { name: 'home', title: 'Ana Sayfa', icon: 'home' },
    { name: 'routes', title: 'Güzergâhlar', icon: 'git-branch' },
    { name: 'taxis', title: 'Taksi', icon: 'car' },
    { name: 'map', title: 'Harita', icon: 'map' },
    { name: 'favorites', title: 'Favoriler', icon: 'heart' },
  ];

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.mint,
        tabBarInactiveTintColor: colors.sage,
        tabBarStyle: {
          backgroundColor: colors.abyss,
          borderTopColor: colors.glassBorder,
          height: 64,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontFamily: 'Figtree_500Medium',
          fontSize: 11,
        },
      }}>
      {screens.map(({ name, title, icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name={icon} color={color} focused={focused} mint={colors.mint} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconWrap: {
    alignItems: 'center',
    gap: 3,
  },
  indicator: {
    width: 16,
    height: 2.5,
    borderRadius: 2,
    backgroundColor: 'transparent',
  },
});
