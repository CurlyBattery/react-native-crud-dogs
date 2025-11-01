import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ presentation: 'pageSheet', title: 'Dogs' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
