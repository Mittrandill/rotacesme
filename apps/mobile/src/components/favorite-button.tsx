import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { useFavorites, type FavoriteItem } from '@/lib/favorites';
import { useTheme } from '@/lib/theme';

export function FavoriteButton({ item, size = 22 }: { item: Omit<FavoriteItem, 'createdAt'>; size?: number }) {
  const { colors } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(item.id);

  return (
    <Pressable
      onPress={() => toggleFavorite(item)}
      accessibilityRole="button"
      accessibilityLabel={active ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      hitSlop={12}
      style={styles.button}>
      <Ionicons name={active ? 'heart' : 'heart-outline'} size={size} color={active ? colors.mint : colors.sage} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
