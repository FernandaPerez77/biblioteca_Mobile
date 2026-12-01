import React, { useContext } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AuthContext } from '../context/AuthContext';

export default function Perfil() {
  const { user, logout } = useContext(AuthContext);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <View style={styles.brandRow}>
        <View style={styles.logoBox}>
          <Ionicons name="book-outline" size={22} color="#FFFFFF" />
        </View>
        <View>
          <Text style={styles.brandTitle}>Biblioteca</Text>
          <Text style={styles.brandSub}>UNIVERSITARIA</Text>
        </View>
      </View>

      <Text style={styles.heroTitle}>
        Mi <Text style={styles.heroAccent}>perfil.</Text>
      </Text>

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons name="person-outline" size={30} color="#B91C1C" />
        </View>
        <Text style={styles.name}>{user?.nombre || 'Estudiante UTR'}</Text>
        <View style={styles.rolePill}>
          <Text style={styles.roleTxt}>{user?.rol || 'USER'}</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>CORREO INSTITUCIONAL</Text>
          <Text style={styles.value}>{user?.email}</Text>

          {user?.matricula ? (
            <>
              <Text style={[styles.label, { marginTop: 14 }]}>MATRÍCULA</Text>
              <Text style={styles.value}>{user.matricula}</Text>
            </>
          ) : null}
        </View>

        <Pressable style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutTxt}>Cerrar sesión</Text>
          <Ionicons name="log-out-outline" size={18} color="#FFFFFF" />
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 48,
    paddingBottom: 100,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 24,
  },
  logoBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#B91C1C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  brandSub: {
    fontSize: 8,
    fontWeight: '700',
    color: '#6B7280',
    letterSpacing: 1.8,
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 20,
  },
  heroAccent: {
    color: '#B91C1C',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 2,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FEF2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
  },
  rolePill: {
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    marginTop: 6,
  },
  roleTxt: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B91C1C',
    letterSpacing: 1,
  },
  infoBox: {
    width: '100%',
    backgroundColor: '#FAFAFA',
    padding: 16,
    borderRadius: 18,
    marginTop: 20,
    marginBottom: 24,
  },
  label: {
    fontSize: 10,
    fontWeight: '800',
    color: '#9CA3AF',
    letterSpacing: 1,
  },
  value: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111827',
    marginTop: 3,
  },
  logoutBtn: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: '#B91C1C',
    paddingVertical: 15,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  logoutTxt: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});