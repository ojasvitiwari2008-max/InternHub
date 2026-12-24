import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  RedHatDisplay_600SemiBold,
  RedHatDisplay_700Bold,
  useFonts,
} from '@expo-google-fonts/red-hat-display';

import {
  Commissioner_400Regular,
  Commissioner_500Medium,
  Commissioner_600SemiBold,
} from '@expo-google-fonts/commissioner';

import { SourceCodePro_500Medium } from '@expo-google-fonts/source-code-pro';

import { InternHubProvider } from './src/context/InternHubContext';
import { AuthProvider } from './src/context/AuthContext';
import { RootNavigator } from './src/navigation/RootNavigator';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [fontsLoaded] = useFonts({
    RedHatDisplay_600SemiBold,
    RedHatDisplay_700Bold,
    Commissioner_400Regular,
    Commissioner_500Medium,
    Commissioner_600SemiBold,
    SourceCodePro_500Medium,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      <AuthProvider>
        <InternHubProvider>
          <RootNavigator />
        </InternHubProvider>
      </AuthProvider>

    </SafeAreaProvider>
  );
}