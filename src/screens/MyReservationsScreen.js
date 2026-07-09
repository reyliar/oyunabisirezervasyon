import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, Spacing, FontSizes, BorderRadius, Fonts } from '../theme/colors';
import { SERVICES } from '../data/packages';

export default function MyReservationsScreen() {
  const [reservations, setReservations] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadReservations();
    }, [])
  );

  const loadReservations = async () => {
    try {
      const data = await AsyncStorage.getItem('reservations');
      if (data) setReservations(JSON.parse(data));
    } catch (e) {
      console.log('Yükleme hatası:', e);
    }
  };

  const deleteReservation = (id) => {
    Alert.alert('Sil', 'Bu rezervasyon kaydını silmek istediğinize emin misiniz?', [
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

  const renderItem = ({ item }) => {
    const svc = SERVICES.find((s) => s.id === item.service);

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.cardDateRow}>
            <Ionicons name="calendar" size={16} color={Colors.primary} />
            <Text style={styles.cardDateText}>{item.eventDate}</Text>
          </View>
          <TouchableOpacity onPress={() => deleteReservation(item.id)}>
            <Ionicons name="trash-outline" size={20} color={Colors.error} />
          </TouchableOpacity>
        </View>
        <View style={styles.cardBody}>
          <View style={styles.infoRow}>
            <Ionicons name="person-outline" size={16} color={Colors.textSecondary} />
            <Text style={styles.infoText}>{item.name}</Text>
            {item.ageGroup ? <Text style={styles.infoExtra}>• {item.ageGroup}</Text> : null}
          </View>
          {item.city ? (
            <View style={styles.infoRow}>
              <Ionicons name="location-outline" size={16} color={Colors.textSecondary} />
              <Text style={styles.infoText}>
                {[item.city, item.district].filter(Boolean).join(' / ')}
              </Text>
            </View>
          ) : null}
          {svc && (
            <View style={styles.serviceChips}>
              <View style={styles.serviceChip}>
                <Text style={styles.serviceChipText}>{svc.name}</Text>
              </View>
            </View>
          )}
        </View>
        <View style={styles.cardFooter}>
          <Text style={styles.cardFooterDate}>{formatDate(item.createdAt)}</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusBadgeText}>İletildi ✓</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={reservations}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={reservations.length === 0 ? styles.emptyList : styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="mail-unread-outline" size={64} color={Colors.textSecondary} style={{ marginBottom: Spacing.lg }} />
            <Text style={styles.emptyTitle}>Henüz Rezervasyon Yok</Text>
            <Text style={styles.emptyDesc}>
              Yaptığınız rezervasyonlar burada listelenecek.{'\n'}
              Hemen bir rezervasyon oluşturmak için Rezervasyon sekmesine gidin.
            </Text>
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
  list: {
    padding: Spacing.lg,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
    overflow: 'hidden',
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
  cardBody: {
    padding: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 4,
  },
  infoText: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.md,
    color: Colors.textPrimary,
  },
  infoExtra: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    color: Colors.textSecondary,
  },
  serviceChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  serviceChip: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  serviceChipText: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.xs,
    fontWeight: '600',
    color: Colors.primaryDark,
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
    backgroundColor: Colors.successLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  statusBadgeText: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.xs,
    color: Colors.success,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    fontFamily: Fonts.bold,
    fontSize: FontSizes.xl,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  emptyDesc: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.md,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
