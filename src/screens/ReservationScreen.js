import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Modal, Animated, Dimensions, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, BorderRadius, Fonts } from '../theme/colors';
import { SERVICES, AGE_GROUPS, CITIES } from '../data/packages';

const { width: W } = Dimensions.get('window');
const NATIVE = Platform.OS !== 'web';

export default function ReservationScreen({ navigation }) {
  const [step, setStep] = useState(1);
  const [sel, setSel] = useState(null); // tek hizmet
  const [showCity, setShowCity] = useState(false);
  const [fd, setFd] = useState({
    name: '', phone: '', eventDate: '', ageGroup: '', city: '', district: '',
    neighborhood: '', street: '', schoolName: '', schoolContact: '', schoolPhone: '', schoolAddress: '', note: '',
  });

  const up = (f, v) => setFd((p) => ({ ...p, [f]: v }));
  const ok = () => { if (step === 1) return !!sel; if (step === 2) return !!fd.name && !!fd.eventDate && !!fd.phone && !!fd.city; return true; };
  const school = sel === 'okul_gosterisi';

  const submit = async () => {
    try {
      const raw = await AsyncStorage.getItem('reservations');
      const list = raw ? JSON.parse(raw) : [];
      list.unshift({ ...fd, id: Date.now().toString(), createdAt: new Date().toISOString(), service: sel, contacted: false });
      await AsyncStorage.setItem('reservations', JSON.stringify(list));
      setStep(4);
    } catch (e) { Alert.alert('Hata', 'Kayıt sırasında sorun oluştu.'); }
  };

  const reset = () => { setStep(1); setSel(null); setFd({ name: '', phone: '', eventDate: '', ageGroup: '', city: '', district: '', neighborhood: '', street: '', schoolName: '', schoolContact: '', schoolPhone: '', schoolAddress: '', note: '' }); };

  if (step === 4) return (
    <SafeAreaView style={s.c} edges={['top']}>
      <View style={s.succ}>
        <Ionicons name="checkmark-circle" size={80} color={Colors.success} style={{ marginBottom: 20 }} />
        <Text style={s.succTitle}>Rezervasyonunuz Alındı!</Text>
        <Text style={s.succDesc}>Talebiniz başarıyla kaydedildi. Oyun Abisi en kısa sürede sizinle iletişime geçecektir.</Text>
        <View style={s.card}>
          <Row icon="person-outline" label={fd.name} />
          <Row icon="call-outline" label={fd.phone} />
          <Row icon="calendar-outline" label={fd.eventDate} />
          <Row icon="location-outline" label={fd.city} />
        </View>
        <TouchableOpacity style={s.btn} onPress={reset}><Ionicons name="add-circle-outline" size={20} color={Colors.textDark} /><Text style={s.btnT}>Yeni Rezervasyon</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );

  const svc = SERVICES.find((x) => x.id === sel);

  return (
    <SafeAreaView style={s.c} edges={['top']}>
      {/* Step indicator */}
      <View style={s.stepWrap}>
        <View style={s.stepRow}>
          {[1,2,3].map((n) => (<React.Fragment key={n}>
            <View style={[s.dot, step>=n&&s.dotOn]}><Text style={[s.dotN, step>=n&&s.dotNO]}>{step>n?'✓':n}</Text></View>
            {n<3&&<View style={[s.line, step>n&&s.lineOn]}/>}
          </React.Fragment>))}
        </View>
        <View style={s.sl}><Text style={[s.slt, step>=1&&s.sltO]}>Hizmet</Text><Text style={[s.slt, step>=2&&s.sltO]}>Bilgiler</Text><Text style={[s.slt, step>=3&&s.sltO]}>Onay</Text></View>
      </View>

      <ScrollView style={s.body} showsVerticalScrollIndicator={false} key={step}>
        {step===1&&<View>
          <Text style={s.ttl}>Hizmet Seçimi</Text>
          <Text style={s.dsc}>İlgilendiğiniz hizmeti seçin (sadece birini seçebilirsiniz).</Text>
          {SERVICES.map((sv) => { const on = sel===sv.id; return (
            <TouchableOpacity key={sv.id} style={[s.svc, on&&s.svcOn]} onPress={() => setSel(on?null:sv.id)}>
              <Ionicons name={sv.icon} size={28} color={on?Colors.primaryDark:Colors.textSecondary} />
              <View style={{flex:1}}><Text style={[s.svcN, on&&s.svcNO]}>{sv.name}</Text><Text style={s.svcD}>{sv.description}</Text></View>
              <Ionicons name={on?'radio-button-on':'radio-button-off'} size={24} color={on?Colors.primary:Colors.border} />
            </TouchableOpacity>
          );})}
        </View>}

        {step===2&&<View>
          <Text style={s.ttl}>İletişim Bilgileri</Text>
          <Text style={s.dsc}>Size ulaşabilmemiz için bilgilerinizi doldurun.</Text>

          <F label="Adınız Soyadınız *"><TextInput style={s.inp} placeholder="Ad Soyad" placeholderTextColor={Colors.textSecondary} value={fd.name} onChangeText={(v)=>up('name',v)} /></F>
          <F label="Telefon Numaranız *"><TextInput style={s.inp} placeholder="05XX XXX XX XX" placeholderTextColor={Colors.textSecondary} value={fd.phone} onChangeText={(v)=>up('phone',v)} keyboardType="phone-pad" /></F>
          <F label="Etkinlik Tarihi *"><TextInput style={s.inp} placeholder="Örn: 15 Ağustos 2026" placeholderTextColor={Colors.textSecondary} value={fd.eventDate} onChangeText={(v)=>up('eventDate',v)} /></F>
          <F label="Çocuğun Yaş Grubu">
            <View style={s.chipR}>{AGE_GROUPS.map((a)=>(<TouchableOpacity key={a} style={[s.chip, fd.ageGroup===a&&s.chipOn]} onPress={()=>up('ageGroup',a)}><Text style={[s.chipT, fd.ageGroup===a&&s.chipTO]}>{a}</Text></TouchableOpacity>))}</View>
          </F>
          <F label="Şehir *">
            <TouchableOpacity style={s.pick} onPress={()=>setShowCity(true)}>
              <Text style={fd.city?s.pickT:s.pickP}>{fd.city||'İl seçiniz...'}</Text>
              <Ionicons name="chevron-down" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </F>
          <F label="İlçe"><TextInput style={s.inp} placeholder="İlçe" placeholderTextColor={Colors.textSecondary} value={fd.district} onChangeText={(v)=>up('district',v)} /></F>
          <View style={s.r}><View style={s.h}><F label="Mahalle"><TextInput style={s.inp} placeholder="Mahalle" placeholderTextColor={Colors.textSecondary} value={fd.neighborhood} onChangeText={(v)=>up('neighborhood',v)} /></F></View><View style={s.h}><F label="Sokak/Cadde"><TextInput style={s.inp} placeholder="Sokak/Cadde" placeholderTextColor={Colors.textSecondary} value={fd.street} onChangeText={(v)=>up('street',v)} /></F></View></View>
          <F label="Notlarınız"><TextInput style={[s.inp,s.ta]} placeholder="Özel istekleriniz..." placeholderTextColor={Colors.textSecondary} multiline numberOfLines={3} value={fd.note} onChangeText={(v)=>up('note',v)} textAlignVertical="top" /></F>

          {school&&<View style={s.sch}>
            <View style={s.schDiv} /><Text style={s.schT}><Ionicons name="school" size={18} color={Colors.primaryDark} /> Okul Bilgileri</Text>
            <F label="Okul Adı"><TextInput style={s.inp} placeholder="Okulun adı" placeholderTextColor={Colors.textSecondary} value={fd.schoolName} onChangeText={(v)=>up('schoolName',v)} /></F>
            <F label="Okul Yetkili Adı"><TextInput style={s.inp} placeholder="Yetkili kişi ad soyad" placeholderTextColor={Colors.textSecondary} value={fd.schoolContact} onChangeText={(v)=>up('schoolContact',v)} /></F>
            <F label="Okul Yetkili Telefon"><TextInput style={s.inp} placeholder="05XX XXX XX XX" placeholderTextColor={Colors.textSecondary} value={fd.schoolPhone} onChangeText={(v)=>up('schoolPhone',v)} keyboardType="phone-pad" /></F>
            <F label="Okul Adresi"><TextInput style={[s.inp,s.ta]} placeholder="Okulun açık adresi..." placeholderTextColor={Colors.textSecondary} multiline numberOfLines={3} value={fd.schoolAddress} onChangeText={(v)=>up('schoolAddress',v)} textAlignVertical="top" /></F>
          </View>}
        </View>}

        {step===3&&<View>
          <Text style={s.ttl}>Rezervasyon Özeti</Text>
          <Text style={s.dsc}>Bilgilerinizi kontrol edip onaylayın.</Text>
          <View style={s.card}><R l="Ad Soyad" v={fd.name} /><R l="Telefon" v={fd.phone} /><R l="Tarih" v={fd.eventDate} /><R l="Yaş Grubu" v={fd.ageGroup||'-'} /><R l="Şehir" v={fd.city} /><R l="Adres" v={[fd.district,fd.neighborhood,fd.street].filter(Boolean).join(', ')||'-'} /></View>
          <View style={s.card}><Text style={s.sumT}>Seçilen Hizmet</Text><View style={s.svcR}><Ionicons name={svc?.icon} size={22} color={Colors.primaryDark} /><Text style={s.svcRN}>{svc?.name}</Text></View></View>
          {school&&(fd.schoolName||fd.schoolPhone)?<View style={s.card}><Text style={s.sumT}>Okul Bilgileri</Text>{fd.schoolName?<R l="Okul Adı" v={fd.schoolName}/>:null}{fd.schoolContact?<R l="Yetkili" v={fd.schoolContact}/>:null}{fd.schoolPhone?<R l="Okul Tel" v={fd.schoolPhone}/>:null}{fd.schoolAddress?<R l="Okul Adresi" v={fd.schoolAddress}/>:null}</View>:null}
          {fd.note?<View style={s.card}><Text style={s.sumT}>Notunuz</Text><Text style={s.note}>{fd.note}</Text></View>:null}
        </View>}
      </ScrollView>

      <View style={s.bot}>
        {step>1?<TouchableOpacity style={s.back} onPress={()=>setStep(step-1)}><Ionicons name="arrow-back" size={20} color={Colors.primaryDark} /><Text style={s.backT}>Geri</Text></TouchableOpacity>:<View style={{flex:1}}/>}
        <TouchableOpacity style={[s.next,!ok()&&s.nextOff]} onPress={()=>step<3?setStep(step+1):submit()} disabled={!ok()}><Text style={s.nextT}>{step===3?'Tamamla':'Devam'}</Text><Ionicons name={step===3?'checkmark':'arrow-forward'} size={20} color={Colors.textDark} /></TouchableOpacity>
      </View>

      {/* City Picker Modal */}
      <Modal visible={showCity} transparent animationType="slide">
        <View style={s.modalWrap}>
          <View style={s.modal}>
            <View style={s.modalH}><Text style={s.modalHT}>İl Seçiniz</Text><TouchableOpacity onPress={()=>setShowCity(false)}><Ionicons name="close" size={24} color={Colors.textPrimary} /></TouchableOpacity></View>
            <ScrollView style={{maxHeight:400}}>{CITIES.map((c)=>(<TouchableOpacity key={c} style={s.modalItem} onPress={()=>{up('city',c);setShowCity(false);}}><Text style={[s.modalIT,fd.city===c&&{color:Colors.primary,fontWeight:'700'}]}>{c}</Text></TouchableOpacity>))}</ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function F({label,children}){return<View style={sf.f}><Text style={sf.l}>{label}</Text>{children}</View>;}
const sf=StyleSheet.create({f:{marginBottom:16},l:{fontFamily:Fonts.regular,fontSize:13,fontWeight:'600',color:Colors.textPrimary,marginBottom:6}});

function Row({icon,label}){return<View style={sr.r}><Ionicons name={icon} size={18} color={Colors.primary} /><Text style={sr.t}>{label}</Text></View>;}
const sr=StyleSheet.create({r:{flexDirection:'row',alignItems:'center',gap:10,paddingVertical:4},t:{fontFamily:Fonts.regular,fontSize:14,fontWeight:'600',color:Colors.textPrimary}});

function R({l,v}){return<View><View style={rr.r}><Text style={rr.l}>{l}</Text><Text style={rr.v}>{v}</Text></View><View style={rr.d}/></View>;}
const rr=StyleSheet.create({r:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingVertical:7},l:{fontFamily:Fonts.regular,fontSize:13,color:Colors.textSecondary,flex:1},v:{fontFamily:Fonts.bold,fontSize:14,fontWeight:'600',color:Colors.textPrimary,flex:1,textAlign:'right'},d:{height:1,backgroundColor:Colors.divider}});

const s = StyleSheet.create({
  c:{flex:1,backgroundColor:Colors.background},
  succ:{flex:1,alignItems:'center',justifyContent:'center',padding:28},
  succTitle:{fontFamily:Fonts.bold,fontSize:24,fontWeight:'800',color:Colors.textPrimary,textAlign:'center'},
  succDesc:{fontFamily:Fonts.regular,fontSize:14,color:Colors.textSecondary,textAlign:'center',marginTop:8,marginBottom:24,lineHeight:20},
  card:{backgroundColor:Colors.surface,borderRadius:16,padding:16,borderWidth:1,borderColor:Colors.border,width:'100%',marginBottom:12},
  btn:{flexDirection:'row',alignItems:'center',backgroundColor:Colors.primary,paddingHorizontal:24,paddingVertical:13,borderRadius:12,gap:8,marginBottom:12},
  btnT:{fontFamily:Fonts.regular,fontSize:14,fontWeight:'700',color:Colors.textDark,textTransform:'uppercase',letterSpacing:0.8},
  stepWrap:{backgroundColor:Colors.surface,paddingHorizontal:24,paddingTop:18,paddingBottom:10,borderBottomWidth:1,borderBottomColor:Colors.border},
  stepRow:{flexDirection:'row',justifyContent:'center',alignItems:'center'},
  dot:{width:34,height:34,borderRadius:17,backgroundColor:Colors.border,alignItems:'center',justifyContent:'center'},
  dotOn:{backgroundColor:Colors.primary},
  dotN:{fontFamily:Fonts.bold,fontSize:15,fontWeight:'700',color:Colors.textSecondary},
  dotNO:{color:Colors.textDark},
  line:{width:44,height:3,backgroundColor:Colors.border,marginHorizontal:6},
  lineOn:{backgroundColor:Colors.primary},
  sl:{flexDirection:'row',justifyContent:'space-around',marginTop:8},
  slt:{fontFamily:Fonts.regular,fontSize:11,fontWeight:'600',color:Colors.textSecondary,textTransform:'uppercase',letterSpacing:0.5},
  sltO:{color:Colors.primaryDark,fontWeight:'700'},
  body:{flex:1,padding:18},
  ttl:{fontFamily:Fonts.bold,fontSize:20,fontWeight:'800',color:Colors.textPrimary,marginBottom:4,textTransform:'uppercase',letterSpacing:0.5},
  dsc:{fontFamily:Fonts.regular,fontSize:13,color:Colors.textSecondary,marginBottom:22,lineHeight:19},
  svc:{flexDirection:'row',alignItems:'center',backgroundColor:Colors.surface,borderRadius:14,padding:14,borderWidth:2,borderColor:Colors.border,marginBottom:10,gap:12},
  svcOn:{borderColor:Colors.primary,backgroundColor:Colors.primaryLight},
  svcN:{fontFamily:Fonts.bold,fontSize:14,fontWeight:'700',color:Colors.textPrimary},
  svcNO:{color:Colors.primaryDark},
  svcD:{fontFamily:Fonts.regular,fontSize:11,color:Colors.textSecondary,marginTop:2,lineHeight:15},
  chipR:{flexDirection:'row',flexWrap:'wrap',gap:8},
  chip:{paddingHorizontal:14,paddingVertical:7,borderRadius:50,backgroundColor:Colors.surface,borderWidth:1,borderColor:Colors.border},
  chipOn:{backgroundColor:Colors.primary,borderColor:Colors.primary},
  chipT:{fontFamily:Fonts.regular,fontSize:13,color:Colors.textPrimary},
  chipTO:{color:Colors.textDark,fontWeight:'600'},
  pick:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',backgroundColor:Colors.surface,borderWidth:1,borderColor:Colors.border,borderRadius:10,paddingHorizontal:14,paddingVertical:13},
  pickT:{fontFamily:Fonts.regular,fontSize:14,color:Colors.textPrimary},
  pickP:{fontFamily:Fonts.regular,fontSize:14,color:Colors.textSecondary},
  inp:{fontFamily:Fonts.regular,backgroundColor:Colors.surface,borderWidth:1,borderColor:Colors.border,borderRadius:10,paddingHorizontal:14,paddingVertical:12,fontSize:14,color:Colors.textPrimary},
  ta:{minHeight:80,paddingTop:12},
  r:{flexDirection:'row',gap:10},
  h:{flex:1},
  sch:{marginTop:8},
  schDiv:{height:1,backgroundColor:Colors.border,marginBottom:18},
  schT:{fontFamily:Fonts.bold,fontSize:15,fontWeight:'700',color:Colors.primaryDark,marginBottom:12},
  sumT:{fontFamily:Fonts.bold,fontSize:14,fontWeight:'700',color:Colors.textPrimary,marginBottom:10},
  svcR:{flexDirection:'row',alignItems:'center',gap:8},
  svcRN:{fontFamily:Fonts.regular,fontSize:14,color:Colors.primaryDark,fontWeight:'500'},
  note:{fontFamily:Fonts.regular,fontSize:13,color:Colors.textSecondary,lineHeight:20,fontStyle:'italic'},
  bot:{flexDirection:'row',alignItems:'center',padding:14,backgroundColor:Colors.surface,borderTopWidth:1,borderTopColor:Colors.border,gap:10},
  back:{flexDirection:'row',alignItems:'center',gap:4,paddingVertical:10},
  backT:{fontFamily:Fonts.regular,fontSize:14,color:Colors.primaryDark,fontWeight:'600'},
  next:{flex:1,flexDirection:'row',alignItems:'center',justifyContent:'center',backgroundColor:Colors.primary,paddingVertical:13,borderRadius:12,gap:6},
  nextOff:{opacity:0.5},
  nextT:{fontFamily:Fonts.regular,fontWeight:'700',fontSize:14,color:Colors.textDark,textTransform:'uppercase',letterSpacing:0.8},
  modalWrap:{flex:1,backgroundColor:'rgba(0,0,0,0.4)',justifyContent:'flex-end'},
  modal:{backgroundColor:Colors.surface,borderTopLeftRadius:20,borderTopRightRadius:20,padding:20,maxHeight:'70%'},
  modalH:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:14},
  modalHT:{fontFamily:Fonts.bold,fontSize:17,fontWeight:'700',color:Colors.textPrimary},
  modalItem:{paddingVertical:13,borderBottomWidth:1,borderBottomColor:Colors.divider},
  modalIT:{fontFamily:Fonts.regular,fontSize:15,color:Colors.textPrimary},
});
