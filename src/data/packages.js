// Oyun Abisi Animasyon - Hizmetler
// Sitede sabit paket/fiyat yoktur; hizmetler modüler olarak sunulur

import { Ionicons } from '@expo/vector-icons';

export const SERVICES = [
  {
    id: 'dogum_gunu',
    name: 'Doğum Günü Organizasyonu',
    description: 'Çocuğunuzun en özel gününde, yaş grubuna uygun oyunlar, yarışmalar ve eğlenceli aktivitelerle unutulmaz bir doğum günü partisi deneyimi.',
    icon: 'gift',
  },
  {
    id: 'okul_gosterisi',
    name: 'Okul Gösterileri',
    description: 'Okul şenliklerinde, yıl sonu etkinliklerinde ve özel günlerde; interaktif sahne şovları ve çocukların bayılacağı eğlenceli gösteriler.',
    icon: 'school',
  },
];

export const AGE_GROUPS = [
  '1-3 Yaş',
  '4-6 Yaş',
  '7-9 Yaş',
  '10-12 Yaş',
  '13+ Yaş',
];

export const CITIES = [
  'Adana','Adıyaman','Afyonkarahisar','Ağrı','Aksaray','Amasya','Ankara','Antalya','Ardahan','Artvin','Aydın',
  'Balıkesir','Bartın','Batman','Bayburt','Bilecik','Bingöl','Bitlis','Bolu','Burdur','Bursa',
  'Çanakkale','Çankırı','Çorum',
  'Denizli','Diyarbakır','Düzce',
  'Edirne','Elazığ','Erzincan','Erzurum','Eskişehir',
  'Gaziantep','Giresun','Gümüşhane',
  'Hakkari','Hatay',
  'Iğdır','Isparta','İstanbul','İzmir',
  'Kahramanmaraş','Karabük','Karaman','Kars','Kastamonu','Kayseri','Kilis','Kırıkkale','Kırklareli','Kırşehir','Kocaeli','Konya','Kütahya',
  'Malatya','Manisa','Mardin','Mersin','Muğla','Muş',
  'Nevşehir','Niğde',
  'Ordu','Osmaniye',
  'Rize',
  'Sakarya','Samsun','Siirt','Sinop','Sivas',
  'Şanlıurfa','Şırnak',
  'Tekirdağ','Tokat','Trabzon','Tunceli',
  'Uşak',
  'Van',
  'Yalova','Yozgat',
  'Zonguldak',
];
