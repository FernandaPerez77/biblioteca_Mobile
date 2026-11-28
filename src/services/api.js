// Cliente HTTP Genérico: punto de unión entre app móvil y Render
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://proyecto-idgs9-v1.onrender.com';
const APP_TOKEN = process.env.EXPO_PUBLIC_API_APP_TOKEN || 'utr-idgs9-equipo-a2-e5c8c68e1ca5dad6c7185308';

let unauthorizedHandler = null;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

export async function apiFetch(endpoint, options = {}) {
  const userToken = await AsyncStorage.getItem('userToken');

  const headers = {
    'Content-Type': 'application/json',
    'x-api-token': APP_TOKEN,
    ...(userToken ? { Authorization: `Bearer ${userToken}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // 401: Limpiar sesión y volver a Login
// 401: Solo limpiar sesión si NO estamos intentando hacer login
  if (response.status === 401 && !endpoint.includes('/auth/login')) {
    await AsyncStorage.multiRemove(['userToken', 'userData']);
    if (unauthorizedHandler) unauthorizedHandler();
    throw new Error('Sesión expirada. Inicia sesión nuevamente.');
  }

  // 403: Alerta de acceso restringido por falta de permisos
  if (response.status === 403) {
    Alert.alert('Acceso restringido', 'No tienes permisos para realizar esta acción.');
    throw new Error('Acceso restringido (403).');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // Extrae el arreglo errors en 400 (datos inválidos) o mensajes en 409 / 429
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      const detalleCampos = data.errors
        .map((err) => `${err.campo}: ${err.mensaje}`)
        .join('\n');
      throw new Error(detalleCampos);
    }
    throw new Error(data.message || data.error || `Error HTTP ${response.status}`);
  }

  return data;
}