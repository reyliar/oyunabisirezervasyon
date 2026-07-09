import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Image, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, BorderRadius, Fonts } from '../theme/colors';

const { width: W } = Dimensions.get('window');

export default function AboutScreen() {
  const go = (url) => Linking.openURL(url);
  const isSmall = W < 380;
  const pad = Math.min(20, W * 0.05);

  return (
    <SafeAreaView style={s.c} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.profile}>
          <View style={s.av}><Image source={require('../../assets/biyografi.jpg')} style={s.avImg} resizeMode="cover" /></View>
          <Text style={s.name}>Uğur Narlık</Text>
          <Text style={s.role}>Oyun Abisi</Text>
          <View style={s.locW}><Ionicons name="location" size={13} color={Colors.primary} /><Text style={s.loc}>İzmir, Türkiye</Text></View>
        </View>

        <View style={s.logoR}><Image source={require('../../assets/yataylogo.png')} style={{ width: isSmall ? 180 : 220, height: isSmall ? 45 : 55 }} resizeMode="contain" /></View>

        <View style={[s.section, { paddingHorizontal: pad }]}>
          <View style={s.tagR}><View style={s.tag}><Text style={s.tt}>Ben Kimim?</Text></View></View>
          <View style={s.card}>
            <Text style={s.quote}>"Her şey, çocukların gözlerindeki o saf mutluluğu görme tutkusuyla başladı."</Text>
            <Text style={s.bioName}>Ben Uğur Narlık.</Text>
            <Text style={s.bio}>{`1989 yılında Trabzon'da doğdum. Anadolu Üniversitesi İşletme Bölümü'nden mezun olduktan sonra, hayatımın dönüm noktası olan çocuk dünyasıyla tanıştım. Şu an eşimle birlikte İzmir'de yaşıyor ve bu güzel şehirden tüm Türkiye'ye neşe taşımaya devam ediyoruz.\n\nÇocuk eğlence sektörüne 2010 yılında adım attım. Doğum günlerinde palyaçoluk yaparak çocukların en özel anlarına ortak oldum. Zamanla işin gösteri ve prodüksiyon kısmına ağırlık vererek kendimi geliştirdim.\n\nBugün, Oyun Abisi Animasyon çatısı altında profesyonel sahne şovları ve çocukları odağına alan organizasyonlar üretmeye devam ediyorum.`}</Text>
          </View>
        </View>

        <View style={[s.section, { paddingHorizontal: pad }]}>
          <View style={s.mvR}>
            <View style={[s.mvC, { backgroundColor: Colors.primaryLight }]}><Ionicons name="flag" size={22} color={Colors.primaryDark} /><Text style={s.mvT}>Misyonumuz</Text><Text style={s.mvTx}>Çocukların sadece eğlenmesini değil; dramatik sanatlardan ilham alarak duyguları hissetmelerini, hayal güçlerini beslemelerini sağlamak.</Text></View>
            <View style={[s.mvC, { backgroundColor: Colors.secondaryLight }]}><Ionicons name="eye" size={22} color={Colors.secondary} /><Text style={s.mvT}>Vizyonumuz</Text><Text style={s.mvTx}>Yenilikçi aktivitelerimizle Türkiye'nin dört bir yanındaki çocuğa ulaşmak, çocuk animasyonu denince akla gelen ilk marka olmak.</Text></View>
          </View>
        </View>

        <View style={[s.section, { paddingHorizontal: pad }]}>
          <View style={s.tagR}><View style={s.tag}><Text style={s.tt}>Instagram</Text></View></View>
          <TouchableOpacity style={s.card} onPress={() => go('https://instagram.com/oyunabisianimasyon')}>
            <View style={s.iH}><Ionicons name="logo-instagram" size={20} color={Colors.primaryDark} /><Text style={s.iHa}>@oyunabisianimasyon</Text></View>
            <View style={s.iS}><Stat n="310" l="Gönderi" /><Stat n="15.4K" l="Takipçi" /><Stat n="2.7K" l="Takip" /></View>
            <Text style={s.iC}>Profili Görüntüle →</Text>
          </TouchableOpacity>
        </View>

        <View style={[s.section, { paddingHorizontal: pad }]}>
          <View style={s.tagR}><View style={s.tag}><Text style={s.tt}>İletişim</Text></View></View>
          <View style={s.card}>
            <CRow icon="call" label="Telefon" val="+90 531 558 88 11" onPress={() => go('tel:+905315588811')} />
            <CRow icon="logo-whatsapp" label="WhatsApp" val="Hızlı Mesaj" color="#25D366" onPress={() => go('https://wa.me/905315588811')} />
            <CRow icon="mail" label="E-Posta" val="iletisim@oyunabisianimasyon.com" onPress={() => go('mailto:iletisim@oyunabisianimasyon.com')} />
            <CRow icon="time" label="Çalışma Saatleri" val="Her Gün 09:00 - 22:00" />
            <CRow icon="globe" label="Web Sitesi" val="oyunabisianimasyon.com" onPress={() => go('https://oyunabisianimasyon.com')} />
          </View>
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Stat({ n, l }) { return <View style={stS.c}><Text style={stS.n}>{n}</Text><Text style={stS.l}>{l}</Text></View>; }
const stS = StyleSheet.create({ c: { alignItems: 'center' }, n: { fontFamily: Fonts.bold, fontSize: 16, fontWeight: '700', color: Colors.textPrimary }, l: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.textSecondary } });

function CRow({ icon, label, val, color, onPress }) {
  const inner = <View style={cr.r}><Ionicons name={icon} size={18} color={color || Colors.primary} /><View style={cr.i}><Text style={cr.l}>{label}</Text><Text style={cr.v}>{val}</Text></View></View>;
  if (onPress) return <TouchableOpacity style={cr.r} onPress={onPress}>{inner}</TouchableOpacity>;
  return inner;
}
const cr = StyleSheet.create({ r: { flexDirection: 'row', alignItems: 'center', paddingVertical: 11, gap: 12 }, i: { flex: 1 }, l: { fontFamily: Fonts.regular, fontSize: 10, color: Colors.textSecondary }, v: { fontFamily: Fonts.regular, fontSize: 14, color: Colors.textPrimary, fontWeight: '500' } });

const s = StyleSheet.create({
  c: { flex: 1, backgroundColor: Colors.background },
  profile: { backgroundColor: Colors.primaryLight, alignItems: 'center', paddingVertical: 24, borderBottomWidth: 1, borderBottomColor: Colors.glassBorder },
  av: { width: 90, height: 90, borderRadius: 45, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center', marginBottom: 10, borderWidth: 3, borderColor: Colors.primary, overflow: 'hidden' },
  avImg: { width: 90, height: 90, borderRadius: 45 },
  name: { fontFamily: Fonts.bold, fontSize: 20, fontWeight: '800', color: Colors.textPrimary },
  role: { fontFamily: Fonts.regular, fontSize: 14, color: Colors.secondary, fontWeight: '600' },
  locW: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  loc: { fontFamily: Fonts.regular, fontSize: 12, color: Colors.secondary },
  logoR: { alignItems: 'center', paddingVertical: 18, backgroundColor: Colors.surface },
  section: { paddingVertical: 14 },
  tagR: { alignItems: 'center', marginBottom: 10 },
  tag: { backgroundColor: Colors.primaryLight, paddingHorizontal: 16, paddingVertical: 5, borderRadius: 50, borderWidth: 1, borderColor: Colors.glassBorder },
  tt: { fontFamily: Fonts.bold, fontSize: 10, fontWeight: '700', color: Colors.primaryDark, letterSpacing: 1, textTransform: 'uppercase' },
  card: { backgroundColor: Colors.surface, borderRadius: 14, padding: 16, borderWidth: 1, borderColor: Colors.border },
  quote: { fontFamily: Fonts.bold, fontSize: 15, fontWeight: '600', color: Colors.primary, fontStyle: 'italic', lineHeight: 24, marginBottom: 12, borderLeftWidth: 3, borderLeftColor: Colors.primary, paddingLeft: 12 },
  bioName: { fontFamily: Fonts.bold, fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 10 },
  bio: { fontFamily: Fonts.regular, fontSize: 14, color: Colors.textPrimary, lineHeight: 22 },
  mvR: { flexDirection: 'row', gap: 10 },
  mvC: { flex: 1, borderRadius: 14, padding: 14, borderWidth: 1, borderColor: Colors.glassBorder },
  mvT: { fontFamily: Fonts.bold, fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginTop: 6 },
  mvTx: { fontFamily: Fonts.regular, fontSize: 12, color: Colors.textPrimary, marginTop: 6, lineHeight: 18 },
  iH: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  iHa: { fontFamily: Fonts.bold, fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  iS: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10, borderTopWidth: 1, borderBottomWidth: 1, borderColor: Colors.divider, marginBottom: 10 },
  iC: { fontFamily: Fonts.regular, color: Colors.primaryDark, fontWeight: '600', fontSize: 13, textAlign: 'right' },
});
