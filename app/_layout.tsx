import { useFonts } from 'expo-font';
import { Stack } from "expo-router";
import { useEffect } from 'react';
import { Text } from 'react-native';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Oddval-SemiBold': require('../assets/fonts/Oddval-SemiBold.ttf'),
    'Oddval-SemiBoldItalic': require('../assets/fonts/Oddval-SemiBoldItalic.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      // Set default font family for all Text components
      (Text as any).defaultProps = (Text as any).defaultProps || {};
      (Text as any).defaultProps.style = { fontFamily: 'Oddval-SemiBold' };
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    <Stack.Screen name="notifications" options={{ headerShown: false }} />
    <Stack.Screen name="settings" options={{ headerShown: false }} />
    <Stack.Screen name="favorites" options={{ headerShown: false }} />
    <Stack.Screen name="details/[title]" options={{ headerShown: false }} />
  </Stack>;
}
