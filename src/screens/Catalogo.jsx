import React, { useState, useEffect, useContext, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Modal,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { apiFetch } from '../services/api';
import { AuthContext } from '../context/AuthContext';

export default function Catalogo() {
  const { user } = useContext(AuthContext);
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [categoria, setCategoria] = useState('Todos');
  const [loading, setLoading] = useState(true);
  const [selectedBook, setSelectedBook] = useState(null);
  const [fechaDevolucion, setFechaDevolucion] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchBooks = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.append('search', search.trim());
      if (categoria !== 'Todos') params.append('categoria', categoria);
      const data = await apiFetch(
        `/api/books${params.toString() ? `?${params}` : ''}`
      );
      setBooks(Array.isArray(data) ? data : data.books || []);
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  }, [search, categoria]);

  useEffect(() => {
    const t = setTimeout(fetchBooks, 300);
    return () => clearTimeout(t);
  }, [fetchBooks]);

  const handleOpenLoan = (book) => {
    setSelectedBook(book);
    setFechaDevolucion(
      new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0]
    );
  };

  const handleConfirmLoan = async () => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fechaDevolucion.trim())) {
      return Alert.alert('Fecha inválida', 'Usa el formato AAAA-MM-DD');
    }
    setSubmitting(true);
    try {
      await apiFetch('/api/loans/books', {
        method: 'POST',
        body: JSON.stringify({
          bookId: selectedBook.id,
          userId: user?.id,
          fechaDevolucionEstimada: fechaDevolucion.trim(),
        }),
      });
      setSelectedBook(null);
      Alert.alert(
        'Préstamo registrado',
        `"${selectedBook.titulo}" solicitado con éxito.`
      );
      fetchBooks();
    } catch (error) {
      Alert.alert('No se pudo solicitar', error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const categorias = [
    'Todos',
    ...new Set(books.map((b) => b.categoria).filter(Boolean)),
  ];

  const renderHeader = () => (
    <View>
      {/* Top Bar */}
      <View style={styles.brandRow}>
        <View style={styles.logoBox}>
          <Ionicons name="book-outline" size={22} color="#FFFFFF" />
        </View>
        <View>
          <Text style={styles.brandTitle}>Biblioteca</Text>
          <Text style={styles.brandSub}>UNIVERSITARIA</Text>
        </View>
      </View>

      {/* Hero */}
      <Text style={styles.heroTitle}>
        Tu espacio de{'\n'}
        <Text style={styles.heroAccent}>conocimiento.</Text>
      </Text>

      {/* Buscador */}
      <View style={styles.searchPill}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por título o autor"
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Chips Categoría */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {categorias.map((cat) => (
          <Pressable
            key={cat}
            style={[styles.chip, categoria === cat && styles.chipOn]}
            onPress={() => setCategoria(cat)}
          >
            <Text
              style={[styles.chipTxt, categoria === cat && styles.chipTxtOn]}
            >
              {cat}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Explora el catálogo</Text>
    </View>
  );

  const renderBook = ({ item }) => {
    const ok = (item.stockDisponible ?? 0) > 0;

    return (
      <Pressable
        style={styles.card}
        disabled={!ok}
        onPress={() => handleOpenLoan(item)}
      >
        {/* Detalles */}
        <View style={styles.cardBody}>
          <View style={styles.catPill}>
            <Text style={styles.catTxt}>
              {(item.categoria || 'General').toUpperCase()}
            </Text>
          </View>
          <Text numberOfLines={2} style={styles.bookTitle}>
            {item.titulo}
          </Text>
          <Text numberOfLines={1} style={styles.author}>
            {item.autor}
          </Text>
          <Text style={styles.isbn}>ISBN {item.isbn}</Text>
          <View style={styles.stockRow}>
            <View
              style={[
                styles.dot,
                { backgroundColor: ok ? '#16A34A' : '#9CA3AF' },
              ]}
            />
            <Text style={styles.stockTxt}>
              {ok ? 'disponibles' : 'agotado'}
            </Text>
          </View>
        </View>

        {/* Botón circular acción */}
        <Pressable
          style={[styles.actionCircle, !ok && { opacity: 0.35 }]}
          disabled={!ok}
          onPress={() => handleOpenLoan(item)}
        >
          <Ionicons name="arrow-forward" size={16} color="#4B5563" />
        </Pressable>
      </Pressable>
    );
  };

  return (
    <View style={styles.screen}>
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#B91C1C"
          style={{ marginTop: 80 }}
        />
      ) : (
        <FlatList
          data={books}
          keyExtractor={(item) => String(item.id)}
          ListHeaderComponent={renderHeader}
          renderItem={renderBook}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Modal Solicitud de Préstamo */}
      <Modal
        visible={!!selectedBook}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedBook(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.modalTitle}>Solicitar Préstamo</Text>
            <Text style={styles.bookTitle}>{selectedBook?.titulo}</Text>
            <Text style={styles.author}>{selectedBook?.autor}</Text>
            <Text style={styles.label}>
              Fecha de devolución estimada (AAAA-MM-DD)
            </Text>
            <TextInput
              style={styles.modalInput}
              value={fechaDevolucion}
              onChangeText={setFechaDevolucion}
              editable={!submitting}
            />
            <View style={styles.modalRow}>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => setSelectedBook(null)}
                disabled={submitting}
              >
                <Text style={styles.cancelTxt}>Cancelar</Text>
              </Pressable>
              <Pressable
                style={styles.confirmBtn}
                onPress={handleConfirmLoan}
                disabled={submitting}
              >
                {submitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.confirmTxt}>Confirmar →</Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  listContent: {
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
    lineHeight: 35,
  },
  heroAccent: {
    color: '#B91C1C',
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 16,
    height: 48,
    gap: 10,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#111827',
  },
  chipsRow: {
    paddingVertical: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  chipOn: {
    backgroundColor: '#B91C1C',
    borderColor: '#B91C1C',
  },
  chipTxt: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  chipTxtOn: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    marginTop: 4,
    marginBottom: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    marginBottom: 14,
    gap: 14,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    elevation: 2,
  },
  cardBody: {
    flex: 1,
  },
  catPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    marginBottom: 6,
  },
  catTxt: {
    fontSize: 9,
    fontWeight: '800',
    color: '#B91C1C',
    letterSpacing: 0.6,
  },
  bookTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    lineHeight: 20,
  },
  author: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 3,
  },
  isbn: {
    fontSize: 10,
    color: '#9CA3AF',
    marginTop: 2,
  },
  stockRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  stockTxt: {
    fontSize: 11,
    color: '#4B5563',
    fontWeight: '600',
  },
  actionCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
    marginTop: 14,
    marginBottom: 6,
  },
  modalInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 12,
    fontSize: 14,
    marginBottom: 20,
  },
  modalRow: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
  },
  cancelTxt: {
    color: '#374151',
    fontWeight: '700',
  },
  confirmBtn: {
    flex: 2,
    backgroundColor: '#B91C1C',
    paddingVertical: 13,
    borderRadius: 999,
    alignItems: 'center',
  },
  confirmTxt: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});