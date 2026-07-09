import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '../theme/colors';
import { SERVICES } from '../data/packages';

const ADMIN_PIN = '3505';

export default function AdminScreen({ navigation }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [reservations, setReservations] = useState([]);

  useFocusEffect(
    useCallback(() => {
      if (authenticated) loadReservations();
    }, [authenticated])
  );

  const loadReservations = async () => {
    try {
      const data = await AsyncStorage.getItem('reservations');
      if (data) setReservations(JSON.parse(data));
    } catch (e) {
      console.log('Yükleme hatası:', e);
    }
  };

  const handlePinSubmit = () => {
    if (pin === ADMIN_PIN) {
      setAuthenticated(true);
      loadReservations();
    } else {
      Alert.alert('Hata', 'Geçersiz PIN kodu!');
      setPin('');
    }
  };

  const markContacted = async (id) => {
    const updated = reservations.map((r) =>
      r.id === id ? { ...r, contacted: !r.contacted } : r
    );
    setReservations(updated);
    await AsyncStorage.setItem('reservations', JSON.stringify(updated));
  };

  const deleteReservation = (id) => {
    Alert.alert('Sil', 'Bu rezervasyonu silmek istediğinize emin misiniz?', [
      { text: 'Vazgeç', style: 'cancel' },
      {
        text: 'Sil',
        style: 'destructive',
        onPress: async () => {
          const updated = reservations.filter((r) => r.id !== id);
          setReservations(updated);
          await AsyncStorage.setItem('reservations', JSON.stringify(updated));
        },
      },
    ]);
  };

  const formatDate = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleDateString('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!authenticated) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.pinContainer}>
          <Ionicons name="shield-checkmark" size={64} color={Colors.primaryDark} style={{ marginBottom: Spacing.lg }} />
          <Text style={styles.pinTitle}>Yönetici Paneli</Text>
          <Text style={styles.pinDesc}>Devam etmek için PIN kodunu girin</Text>
          <TextInput
            style={styles.pinInput}
            keyboardType="number-pad"
            maxLength={4}
            secureTextEntry
            value={pin}
            onChangeText={setPin}
            placeholder="• • • •"
            placeholderTextColor={Colors.textSecondary}
            onSubmitEditing={handlePinSubmit}
          />
          <TouchableOpacity style={styles.pinButton} onPress={handlePinSubmit}>
            <Ionicons name="lock-open" size={20} color="#fff" />
            <Text style={styles.pinButtonText}>Giriş Yap</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const pendingCount = reservations.filter((r) => !r.contacted).length;

  const renderItem = ({ item }) => {
    const svc = SERVICES.find((s) => s.id === item.service);

    return (
      <View style={[styles.card, item.contacted && styles.cardContacted]}>
        <View style={styles.cardHeader}>
          <View style={styles.cardDateRow}>
            <Ionicons name="calendar" size={16} color={Colors.primary} />
            <Text style={styles.cardDateText}>{item.eventDate}</Text>
          </View>
          <View style={styles.cardActions}>
            <TouchableOpacity
              style={[styles.actionBtn, item.contacted && styles.actionBtnDone]}
              onPress={() => markContacted(item.id)}
            >
              <Ionicons
                name={item.contacted ? 'checkmark-circle' : 'checkmark-circle-outline'}
                size={22}
                color={item.contacted ? '#2D8A4E' : Colors.textSecondary}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => deleteReservation(item.id)}>
              <Ionicons name="trash-outline" size={20} color={Colors.error} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.infoRow}>
            <Ionicons name="person-outline" size={16} color={Colors.textSecondary} style={{ marginRight: Spacing.sm }} />
            <Text style={styles.infoValue}>{item.name}</Text>
            {item.ageGroup ? <Text style={styles.infoExtra}>• {item.ageGroup}</Text> : null}
          </View>
          {item.city ? (
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={16} color={Colors.textSecondary} style={{ marginRight: Spacing.sm }} />
              <Text style={styles.infoValue}>
                {[item.city, item.district, item.neighborhood, item.street]
                  .filter(Boolean)
                  .join(', ')}
              </Text>
            </View>
          ) : null}
          {item.schoolName || item.schoolAddress ? (
            <View style={styles.infoRow}>
              <Ionicons name="school-outline" size={16} color={Colors.textSecondary} style={{ marginRight: Spacing.sm }} />
              <Text style={styles.infoValue}>
                {[item.schoolName, item.schoolAddress].filter(Boolean).join(' - ')}
              </Text>
            </View>
          ) : null}
          {item.note ? (
            <View style={styles.infoRow}>
              <Ionicons name="document-text-outline" size={16} color={Colors.textSecondary} style={{ marginRight: Spacing.sm }} />
              <Text style={styles.infoNote}>{item.note}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.cardFooterDate}>{formatDate(item.createdAt)}</Text>
          <View style={[styles.statusBadge, item.contacted ? styles.statusDone : styles.statusPending]}>
            <Text style={[styles.statusText, item.contacted && styles.statusTextDone]}>
              {item.contacted ? 'İletişime Geçildi ✓' : 'Bekliyor'}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Yönetici Paneli</Text>
          <Text style={styles.headerSubtitle}>
            {reservations.length} rezervasyon • {pendingCount} bekleyen
          </Text>
        </View>
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => { setAuthenticated(false); setPin(''); }}
        >
          <Ionicons name="log-out-outline" size={22} color={Colors.error} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={reservations}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={reservations.length === 0 ? styles.emptyList : styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="mail-unread-outline" size={64} color={Colors.textSecondary} style={{ marginBottom: Spacing.md }} />
            <Text style={styles.emptyTitle}>Henüz Rezervasyon Yok</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  // PIN Screen
  pinContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  pinIcon: {
    fontSize: 64,
    marginBottom: Spacing.lg,
  },
  pinTitle: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.xxl,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: 0.5,
  },
  pinDesc: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  pinInput: {
    fontFamily: Fonts.bold,
    fontSize: 32,
    fontWeight: '700',
    color: Colors.textPrimary,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    width: 180,
    textAlign: 'center',
    letterSpacing: 12,
    marginBottom: Spacing.lg,
  },
  pinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  pinButtonText: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.textDark,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  // Admin Panel
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.xl,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  logoutBtn: {
    padding: Spacing.sm,
  },
  list: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: Spacing.md,
  },
  emptyTitle: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  cardContacted: {
    opacity: 0.7,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  cardDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  cardDateText: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.md,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  cardActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionBtn: {
    padding: 4,
  },
  actionBtnDone: {},
  cardBody: {
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: 4,
  },
  infoLabel: {
    fontSize: FontSizes.sm,
    width: 24,
  },
  infoValue: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.md,
    color: Colors.textPrimary,
    flex: 1,
  },
  infoExtra: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  infoNote: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    flex: 1,
  },
  servicesText: {
    fontSize: 22,
    marginTop: Spacing.xs,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  cardFooterDate: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.xs,
    color: Colors.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  statusPending: {
    backgroundColor: Colors.warningLight,
  },
  statusDone: {
    backgroundColor: Colors.successLight,
  },
  statusText: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.warning,
  },
  statusTextDone: {
    color: Colors.success,
  },
});
