import React, { useRef } from 'react';
import { View, Image, StyleSheet, Animated, Platform, TouchableOpacity, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts } from '../theme/colors';

import HomeScreen from '../screens/HomeScreen';
import ReservationScreen from '../screens/ReservationScreen';
import MyReservationsScreen from '../screens/MyReservationsScreen';
import AdminScreen from '../screens/AdminScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const NATIVE = Platform.OS !== 'web';

function HeaderLogo() {
  return (
    <View style={hs.w}>
      <Image source={require('../../assets/favico.png')} style={hs.img} resizeMode="contain" />
    </View>
  );
}
const hs = StyleSheet.create({ w: { alignItems: 'center', justifyContent: 'center' }, img: { width: 72, height: 72 } });

const headerOpts = {
  headerStyle: { backgroundColor: Colors.surface },
  headerTintColor: Colors.textPrimary,
  headerTitle: () => <HeaderLogo />,
  headerTitleAlign: 'center',
  headerShadowVisible: false,
  animation: 'fade',
};

function HomeStack() {
  return <Stack.Navigator screenOptions={headerOpts}><Stack.Screen name="HomeMain" component={HomeScreen} options={{ title: 'Oyun Abisi Animasyon' }} /></Stack.Navigator>;
}
function ReservationStack() {
  return <Stack.Navigator screenOptions={headerOpts}><Stack.Screen name="ReservationMain" component={ReservationScreen} options={{ title: 'Rezervasyon' }} /></Stack.Navigator>;
}
function MyReservationsStack() {
  return <Stack.Navigator screenOptions={headerOpts}><Stack.Screen name="MyReservationsMain" component={MyReservationsScreen} options={{ title: 'Kayıtlarım' }} /></Stack.Navigator>;
}

// Özel tab butonu - scale animasyonlu
function TabBtn({ label, icon, focused, color, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;
  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.85, duration: 80, useNativeDriver: NATIVE }),
      Animated.spring(scale, { toValue: 1, friction: 3, useNativeDriver: NATIVE }),
    ]).start();
    onPress();
  };
  return (
    <TouchableOpacity onPress={handlePress} style={tb.btn} activeOpacity={1}>
      <Animated.View style={[tb.iconW, focused && tb.iconWOn, { transform: [{ scale }] }]}>
        <Ionicons name={focused ? icon : `${icon}-outline`} size={22} color={color} />
      </Animated.View>
      <Text style={[tb.lbl, { color }]}>{label}</Text>
      {focused && <View style={tb.dot} />}
    </TouchableOpacity>
  );
}
const tb = StyleSheet.create({
  btn: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 6 },
  iconW: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  iconWOn: { backgroundColor: Colors.primaryLight },
  lbl: { fontFamily: Fonts.regular, fontSize: 10, fontWeight: '600', marginTop: 2, textAlign: 'center' },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.primary, marginTop: 3 },
});

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: Colors.surface, borderTopColor: Colors.border, height: 64, paddingTop: 4 } }}
      tabBar={({ state, descriptors, navigation }) => (
        <View style={tbs.bar}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;
            const colors = { Keşfet: 'home', Rezerve: 'calendar', Kayıtlar: 'list' };
            const labels = { Keşfet: 'Keşfet', Rezerve: 'Rezerve', Kayıtlar: 'Kayıtlar' };
            const icon = colors[route.name];
            if (!icon) return null;
            return (
              <TabBtn
                key={route.key}
                label={labels[route.name]}
                icon={icon}
                focused={isFocused}
                color={isFocused ? Colors.primaryDark : Colors.textSecondary}
                onPress={() => navigation.navigate(route.name)}
              />
            );
          })}
        </View>
      )}
    >
      <Tab.Screen name="Keşfet" component={HomeStack} />
      <Tab.Screen name="Rezerve" component={ReservationStack} />
      <Tab.Screen name="Kayıtlar" component={MyReservationsStack} />
      <Tab.Screen name="Panel" component={AdminScreen} options={{ tabBarButton: () => null }} />
    </Tab.Navigator>
  );
}
const tbs = StyleSheet.create({
  bar: { flexDirection: 'row', backgroundColor: Colors.surface, borderTopWidth: 1, borderTopColor: Colors.border, height: 64, paddingBottom: 4 },
});
