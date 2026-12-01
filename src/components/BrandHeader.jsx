import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function BrandHeader() {
  return (
    <View style={styles.brandRow}>
      <View style={styles.logoBox}>
        <Ionicons name="book-outline" size={22} color="#FFFFFF" />
      </View>
      <View>
        <Text style={styles.brandTitle}>Biblioteca</Text>
        <Text style={styles.brandSub}>UNIVERSITARIA</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
});