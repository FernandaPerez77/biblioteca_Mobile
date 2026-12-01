import React, { useState } from 'react';
import {
  View, 
  Text, 
  TextInput,
   Pressable, 
   ActivityIndicator,
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { apiFetch } from '../services/api';

export default function Register({ navigation }) {
  const [form, setForm] = useState({ nombre: '', matricula: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async () => {
    if (!form.nombre.trim() || !form.matricula.trim() || !form.email.trim() || !form.password) {
      return setErrorMsg('Todos los campos son obligatorios.');
    }
    if (form.password !== form.confirm) {
      return setErrorMsg('Las contraseñas no coinciden.');
    }

    setLoading(true);
    try {
      await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          nombre: form.nombre.trim(),
          matricula: form.matricula.trim(),
          email: form.email.trim(),
          password: form.password,
          rol: 'USER',
        }),
      });
      Alert.alert('Cuenta creada', 'Registro exitoso. Ahora inicia sesión.', [
        { text: 'Ir a Login', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (error) {
      setErrorMsg(error.message || 'No se pudo completar el registro.');
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: 'nombre', label: 'Nombre completo', placeholder: 'Nombre y apellidos' },
    { key: 'matricula', label: 'Matrícula', placeholder: '202500001', autoCap: 'characters' },
    { key: 'email', label: 'Correo institucional', placeholder: 'nombre@universidad.edu', kb: 'email-address', autoCap: 'none' },
    { key: 'password', label: 'Contraseña', placeholder: 'Crea una contraseña', secure: true },
    { key: 'confirm', label: 'Confirmar contraseña', placeholder: 'Repite tu contraseña', secure: true },
  ];

  return (
    <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <View style={styles.brandRow}>
            <View style={styles.logoBox}>
              <Ionicons name="book-outline" size={24} color="#FFFFFF" />
            </View>
            <View>
              <Text style={styles.brandTitle}>Biblioteca</Text>
              <Text style={styles.brandSub}>UNIVERSITARIA</Text>
            </View>
          </View>

          <Text style={styles.title}>Crear una cuenta</Text>
          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          {fields.map((f) => (
            <View key={f.key}>
              <Text style={styles.label}>{f.label}</Text>
              <TextInput
                style={styles.pillInput}
                placeholder={f.placeholder}
                placeholderTextColor="#9CA3AF"
                keyboardType={f.kb || 'default'}
                autoCapitalize={f.autoCap || 'sentences'}
                secureTextEntry={!!f.secure}
                value={form[f.key]}
                onChangeText={(t) => handleChange(f.key, t)}
                editable={!loading}
              />
            </View>
          ))}

          <Pressable
            style={[styles.pillButton, loading && { opacity: 0.7 }]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <View style={styles.btnContent}>
                <Text style={styles.btnText}>Crear cuenta</Text>
                <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
              </View>
            )}
          </Pressable>

          <Pressable style={styles.loginLink} onPress={() => navigation.navigate('Login')} disabled={loading}>
            <Text style={styles.loginText}>¿Ya tienes cuenta? <Text style={styles.loginBold}>Inicia sesión</Text></Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { 
    flex: 1, 
    backgroundColor: '#F3F4F6' 
  },
  scroll: { 
    flexGrow: 1, 
    justifyContent: 'center', 
    padding: 20 
  },
  card: { 
    backgroundColor: '#FFFFFF', 
    borderRadius: 32, 
    padding: 24, 
    elevation: 4 
  },
  brandRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12, 
    marginBottom: 22 
  },
  logoBox: { 
    width: 44, 
    height: 44, 
    borderRadius: 12, 
    backgroundColor: '#B91C1C', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  brandTitle: { 
    fontSize: 17, 
    fontWeight: '800', 
    color: '#111827' 
  },
  brandSub: { 
    fontSize: 9, 
    fontWeight: '700', 
    color: '#6B7280', 
    letterSpacing: 1.8 
  },
  title: { 
    fontSize: 26, 
    fontWeight: '800', 
    color: '#111827' 
  },
  errorText: { 
    backgroundColor: '#FEF2F2', 
    color: '#B91C1C', 
    padding: 10, 
    borderRadius: 12, 
    fontSize: 12, 
    marginBottom: 10 
  },
  label: { 
    fontSize: 11, 
    fontWeight: '700', 
    color: '#374151', 
    marginBottom: 6, 
    marginTop: 6 
  },
  pillInput: { 
    backgroundColor: '#F3F4F6', 
    borderWidth: 1, 
    borderColor: '#E5E7EB', 
    borderRadius: 999, 
    paddingHorizontal: 18, 
    paddingVertical: 12, 
    fontSize: 13, 
    color: '#111827', 
    marginBottom: 6 
  },
  pillButton: { 
    backgroundColor: '#B91C1C', 
    borderRadius: 999, 
    paddingVertical: 15, 
    alignItems: 'center', 
    marginTop: 18 
  },
  btnContent: { 
    flexDirection: 'row',
    alignItems: 'center', 
    gap: 8 
  },
  btnText: { 
    color: '#FFFFFF', 
    fontSize: 14, 
    fontWeight: '700' 
  },
  loginLink: { 
    marginTop: 14, 
    alignItems: 'center' 
  },
  loginText: { 
    fontSize: 12, 
    color: '#6B7280' 
  },
  loginBold: { 
    color: '#B91C1C', 
    fontWeight: '700' 
  },
});