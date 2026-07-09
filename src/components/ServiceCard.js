import React, { useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '../theme/colors';

const NATIVE = Platform.OS !== 'web';

export default function ServiceCard({ service, onPress }) {
  const scale = useRef(new Animated.Value(1)).current;
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={st.card}
        onPress={onPress}
        onPressIn={() => Animated.spring(scale, { toValue: 0.97, useNativeDriver: NATIVE }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: NATIVE, friction: 3 }).start()}
        activeOpacity={1}
      >
        <View style={st.iconBox}>
          <Ionicons name={service.icon} size={32} color={Colors.primaryDark} />
        </View>
        <View style={st.textCol}>
          <Text style={st.name}>{service.name}</Text>
          <Text style={st.desc}>{service.description}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={Colors.primary} style={{ opacity: 0.5 }} />
      </TouchableOpacity>
    </Animated.View>
  );
}

const st = StyleSheet.create({
  card: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 12,
    gap: 14,
    shadowColor: '#C9A344',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  textCol: {
    flex: 1,
  },
  name: {
    fontFamily: Fonts.bold,
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 3,
    letterSpacing: 0.3,
  },
  desc: {
    fontFamily: Fonts.regular,
    fontSize: 12,
    color: Colors.textSecondary,
    lineHeight: 17,
  },
});
