import { Platform } from 'react-native';
import * as Linking from 'expo-linking';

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

  if (url) {
    Linking.openURL(url);
  }
}

export function openUrl(url: string) {
  Linking.openURL(url);
}
