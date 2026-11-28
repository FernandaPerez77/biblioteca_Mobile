import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { apiFetch } from '../services/api';

export default function MisPrestamos() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadLoans = async () => {
    try {
      const data = await apiFetch('/api/loans/books');
      setLoans(Array.isArray(data) ? data : data.loans || []);
    } catch (e) {
      console.error(e.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadLoans();
    }, [])
  );

  const renderHeader = () => (
    <View>
      <View style={styles.brandRow}>
        <View style={styles.logoBox}>
          <Ionicons name="book-outline" size={22} color="#FFFFFF" />
        </View>
        <View>
          <Text style={styles.brandTitle}>Biblioteca</Text>
          <Text style={styles.brandSub}>UNIVERSITARIA</Text>
        </View>
      </View>

      <Text style={styles.kicker}>HISTORIAL DE LECTURA</Text>
      <Text style={styles.heroTitle}>
        Mis <Text style={styles.heroAccent}>préstamos.</Text>
      </Text>
      <Text style={styles.heroSub}>Consulta el estado y fechas de tus libros solicitados.</Text>
    </View>
  );

  const renderItem = ({ item }) => {
    const devuelto = item.estatus === 'DEVUELTO';
    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <View style={[styles.badge, devuelto ? styles.badgeOk : styles.badgeActive]}>
            <Text style={[styles.badgeTxt, devuelto ? styles.badgeTxtOk : styles.badgeTxtActive]}>
              {item.estatus || 'PRESTADO'}
            </Text>
          </View>
          <Text style={styles.dateTag}>#{item.loanId || item.id}</Text>
        </View>

        <Text style={styles.book}>{item.libro || item.Book?.titulo || 'Libro'}</Text>

        <View style={styles.datesBox}>
          <Text style={styles.meta}>Solicitado: <Text style={styles.metaBold}>{item.fechaPrestamo?.split('T')[0] || '—'}</Text></Text>
          <Text style={styles.meta}>Devolución: <Text style={styles.metaBold}>{item.fechaDevolucionEstimada?.split('T')[0] || '—'}</Text></Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screen}>
      {loading ? (
        <ActivityIndicator size="large" color="#B91C1C" style={{ marginTop: 80 }} />
      ) : (
        <FlatList
          data={loans}
          keyExtractor={(item, i) => String(item.loanId || item.id || i)}
          ListHeaderComponent={renderHeader}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); loadLoans(); }} />}
          ListEmptyComponent={<Text style={styles.empty}>Aún no tienes préstamos registrados.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FAFAFA' },
  listContent: { paddingHorizontal: 20, paddingTop: 48, paddingBottom: 100 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 24 },
  logoBox: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#B91C1C', justifyContent: 'center', alignItems: 'center' },
  brandTitle: { fontSize: 16, fontWeight: '800', color: '#111827' },
  brandSub: { fontSize: 8, fontWeight: '700', color: '#6B7280', letterSpacing: 1.8 },
  kicker: { fontSize: 10, fontWeight: '800', color: '#B91C1C', letterSpacing: 1.4, marginBottom: 6 },
  heroTitle: { fontSize: 30, fontWeight: '800', color: '#111827', lineHeight: 35 },
  heroAccent: { color: '#B91C1C' },
  heroSub: { fontSize: 13, color: '#6B7280', marginTop: 8, marginBottom: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 24, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: '#F3F4F6', elevation: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeActive: { backgroundColor: '#FEF2F2' },
  badgeOk: { backgroundColor: '#DCFCE7' },
  badgeTxt: { fontSize: 10, fontWeight: '800', letterSpacing: 0.6 },
  badgeTxtActive: { color: '#B91C1C' },
  badgeTxtOk: { color: '#15803D' },
  dateTag: { fontSize: 11, color: '#9CA3AF', fontWeight: '600' },
  book: { fontSize: 16, fontWeight: '800', color: '#111827', marginBottom: 12 },
  datesBox: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#FAFAFA', padding: 12, borderRadius: 14 },
  meta: { fontSize: 12, color: '#6B7280' },
  metaBold: { color: '#111827', fontWeight: '700' },
  empty: { textAlign: 'center', color: '#6B7280', marginTop: 40, fontSize: 13 },
});