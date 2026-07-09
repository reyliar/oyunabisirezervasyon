import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Image, Animated, Dimensions, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Video } from 'expo-av';
import { Colors, Spacing, BorderRadius, Fonts } from '../theme/colors';
import { SERVICES } from '../data/packages';
import ServiceCard from '../components/ServiceCard';

const { width: W } = Dimensions.get('window');
const NATIVE = Platform.OS !== 'web';

function FadeSlide({ children, delay = 0 }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => { Animated.timing(v, { toValue: 1, duration: 500, delay, useNativeDriver: NATIVE }).start(); }, []);
  return <Animated.View style={{ opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0,1], outputRange: [25,0] }) }] }}>{children}</Animated.View>;
}

function Btn({ children, style, onPress }) {
  const s = useRef(new Animated.Value(1)).current;
  return <Animated.View style={{ transform: [{ scale: s }] }}>
    <TouchableOpacity style={style} onPress={onPress} onPressIn={() => Animated.spring(s, { toValue: 0.95, useNativeDriver: NATIVE }).start()} onPressOut={() => Animated.spring(s, { toValue: 1, useNativeDriver: NATIVE, friction: 3 }).start()} activeOpacity={1}>{children}</TouchableOpacity>
  </Animated.View>;
}

export default function HomeScreen({ navigation }) {
  const go = (url) => Linking.openURL(url);
  const isSmall = W < 380;
  const logoW = Math.min(W * 0.85, 380);
  const logoH = logoW * 0.35;

  return (
    <SafeAreaView style={st.c} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <FadeSlide>
          <View style={st.hero}>
            <View style={st.vidWrap}>
              <Video source={require('../../assets/hero-bg.mp4')} style={st.vid} resizeMode="cover" isLooping isMuted shouldPlay />
              <View style={st.vidOver} />
            </View>
            <View style={st.hc}>
              <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Panel')} activeOpacity={1} style={st.logoW}>
                <Image source={require('../../assets/yataylogo.png')} style={{ width: logoW, height: logoH }} resizeMode="contain" />
              </TouchableOpacity>
              <Text style={st.hs}>Çocukların dilinden anlayan, eğlencenin profesyonel adresi</Text>
              <View style={st.hb}>
                <Btn style={st.hbtn} onPress={() => navigation.getParent()?.navigate('Rezerve')}>
                  <Ionicons name="calendar" size={17} color={Colors.textDark} /><Text style={st.hbt}>Rezervasyon Yap</Text>
                </Btn>
                <Btn style={st.hbo} onPress={() => go('tel:+905315588811')}>
                  <Ionicons name="call" size={17} color={Colors.primary} /><Text style={st.hbot}>Hemen Ara</Text>
                </Btn>
              </View>
            </View>
          </View>
        </FadeSlide>

        <FadeSlide delay={120}>
          <View style={st.sec}>
            <View style={st.tagR}><View style={st.tag}><Text style={st.tt}>NELER YAPIYORUM?</Text></View></View>
            <Text style={st.st}>Sunduğum <Text style={st.gt}>Hizmetler</Text></Text>
            <Text style={st.sd}>Her biri özenle hazırlanmış, çocukların bayılacağı hizmetlerimden dilediğinizi seçerek rezervasyon oluşturabilirsiniz.</Text>
            <View style={st.sg}>
              {SERVICES.map((sv, i) => <FadeSlide key={sv.id} delay={200 + i * 80}><ServiceCard service={sv} /></FadeSlide>)}
            </View>
          </View>
        </FadeSlide>

        <FadeSlide delay={350}>
          <View style={st.cta}>
            <Ionicons name="sparkles" size={30} color="#fff" style={{ marginBottom: 14 }} />
            <Text style={st.ctat}>Hayalinizdeki Parti İçin{'\n'}Hemen İletişime Geçin!</Text>
            <Text style={st.ctad}>Her gün 09:00 - 22:00 arası ulaşabilirsiniz</Text>
            <View style={st.ctab}>
              <Btn style={st.ctabtn} onPress={() => go('tel:+905315588811')}><Ionicons name="call" size={18} color={Colors.textDark} /><Text style={st.ctabt}>+90 531 558 88 11</Text></Btn>
              <Btn style={st.ctabo} onPress={() => go('mailto:iletisim@oyunabisianimasyon.com')}><Ionicons name="mail" size={18} color="#fff" /><Text style={st.ctabot}>E-Posta Gönder</Text></Btn>
            </View>
          </View>
        </FadeSlide>

        <FadeSlide delay={480}>
          <View style={st.footer}>
            <Image source={require('../../assets/yataylogo.png')} style={{ width: isSmall ? 200 : 260, height: isSmall ? 50 : 65 }} resizeMode="contain" />
            <Text style={st.fb}>© 2026 Oyun Abisi Animasyon</Text>
            <Text style={st.fr}>Tüm Hakları Saklıdır</Text>
            <View style={st.fs}>
              <TouchableOpacity onPress={() => go('https://instagram.com/oyunabisianimasyon')}><Ionicons name="logo-instagram" size={20} color={Colors.primaryDark} /></TouchableOpacity>
              <TouchableOpacity onPress={() => go('https://wa.me/905315588811')}><Ionicons name="logo-whatsapp" size={20} color={Colors.primaryDark} /></TouchableOpacity>
              <TouchableOpacity onPress={() => go('mailto:iletisim@oyunabisianimasyon.com')}><Ionicons name="mail" size={20} color={Colors.primaryDark} /></TouchableOpacity>
              <TouchableOpacity onPress={() => go('https://oyunabisianimasyon.com')}><Ionicons name="globe" size={20} color={Colors.primaryDark} /></TouchableOpacity>
            </View>
          </View>
        </FadeSlide>
      </ScrollView>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  c: { flex: 1, backgroundColor: Colors.background },
  hero: { backgroundColor: Colors.primaryDark, marginHorizontal: Math.min(20, W * 0.04), marginTop: 10, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: Colors.glassBorder, position: 'relative' },
  vidWrap: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  vid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  vidOver: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)' },
  hc: { padding: Math.min(28, W * 0.06), alignItems: 'center', zIndex: 1 },
  logoW: { width: '100%', alignItems: 'center', marginBottom: 10 },
  hs: { fontFamily: Fonts.regular, fontSize: 14, color: 'rgba(255,255,255,0.9)', textAlign: 'center', marginTop: 8, lineHeight: 22, paddingHorizontal: 10 },
  hb: { flexDirection: 'row', gap: 10, marginTop: 20 },
  hbtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.primary, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12, gap: 7 },
  hbt: { fontFamily: Fonts.regular, fontSize: 13, fontWeight: '700', color: Colors.textDark, textTransform: 'uppercase', letterSpacing: 0.8 },
  hbo: { flexDirection: 'row', alignItems: 'center', borderWidth: 2, borderColor: Colors.primary, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12, gap: 7 },
  hbot: { fontFamily: Fonts.regular, fontSize: 13, fontWeight: '700', color: Colors.primary, textTransform: 'uppercase', letterSpacing: 0.8 },
  sec: { padding: Math.min(20, W * 0.05), paddingTop: 36 },
  tagR: { alignItems: 'center', marginBottom: 10 },
  tag: { backgroundColor: Colors.primaryLight, paddingHorizontal: 16, paddingVertical: 5, borderRadius: 50, borderWidth: 1, borderColor: Colors.glassBorder },
  tt: { fontFamily: Fonts.bold, fontSize: 10, fontWeight: '700', color: Colors.primaryDark, letterSpacing: 1, textTransform: 'uppercase' },
  st: { fontFamily: Fonts.bold, fontSize: 26, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center', textTransform: 'uppercase', letterSpacing: 1 },
  gt: { color: Colors.primary },
  sd: { fontFamily: Fonts.regular, fontSize: 13, color: Colors.textSecondary, textAlign: 'center', marginTop: 10, marginBottom: 24, lineHeight: 20, paddingHorizontal: 8 },
  sg: { gap: 0 },
  cta: { backgroundColor: Colors.primaryDark, marginHorizontal: Math.min(20, W * 0.04), marginVertical: 16, borderRadius: 20, padding: 24, alignItems: 'center' },
  ctat: { fontFamily: Fonts.bold, fontSize: 20, fontWeight: '800', color: '#fff', textAlign: 'center', lineHeight: 28, letterSpacing: 0.5 },
  ctad: { fontFamily: Fonts.regular, fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 6, marginBottom: 18 },
  ctab: { gap: 10, width: '100%' },
  ctabtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.primary, paddingVertical: 13, borderRadius: 12, gap: 7 },
  ctabt: { fontFamily: Fonts.regular, fontSize: 14, fontWeight: '700', color: Colors.textDark, letterSpacing: 0.5 },
  ctabo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)', paddingVertical: 13, borderRadius: 12, gap: 7 },
  ctabot: { fontFamily: Fonts.regular, fontSize: 14, fontWeight: '600', color: '#fff', letterSpacing: 0.5 },
  footer: { alignItems: 'center', padding: 24, paddingBottom: 44 },
  fb: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.textSecondary },
  fr: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.textSecondary },
  fs: { flexDirection: 'row', gap: 18, marginTop: 10 },
});
