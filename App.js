import React, { useEffect, useRef, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold, Outfit_800ExtraBold } from '@expo-google-fonts/outfit';
import * as SplashScreen from 'expo-splash-screen';
import { View, Image, Animated, StyleSheet, Platform } from 'react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { Colors } from './src/theme/colors';

SplashScreen.preventAutoHideAsync();
const NATIVE = Platform.OS !== 'web';

function LoadingScreen() {
  const spin = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(Animated.timing(spin, { toValue: 1, duration: 1200, useNativeDriver: NATIVE })).start();
  }, []);
  return (
    <View style={ls.wrap}>
      <Image source={require('./assets/logo.png')} style={ls.logo} resizeMode="contain" />
      <Animated.View style={[ls.spinner, { transform: [{ rotate: spin.interpolate({ inputRange: [0,1], outputRange: ['0deg','360deg'] }) }] }]} />
    </View>
  );
}
const ls = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.background, gap: 28 },
  logo: { width: 90, height: 90 },
  spinner: { width: 44, height: 44, borderRadius: 22, borderWidth: 3, borderColor: Colors.primaryLight, borderTopColor: Colors.primary },
});

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Outfit_400Regular, Outfit_600SemiBold, Outfit_700Bold, Outfit_800ExtraBold,
    Ionicons: require('@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.ttf'),
  });

  const onReady = useCallback(async () => {
    if (fontsLoaded || fontError) await SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  useEffect(() => { onReady(); }, [onReady]);

  if (!fontsLoaded && !fontError) return <LoadingScreen />;

  return (
    <SafeAreaProvider onLayout={onReady}>
      <NavigationContainer>
        <StatusBar style="dark" backgroundColor={Colors.background} />
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
