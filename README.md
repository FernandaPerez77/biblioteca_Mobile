# Biblioteca Universitaria — App Móvil (React Native + Expo)

Aplicación móvil nativa desarrollada para la asignatura **Desarrollo para Dispositivos Inteligentes** (9° Cuatrimestre IDGS — Universidad Tecnológica El Retoño), correspondiente al **Proyecto A: Sistema de Control de Biblioteca Universitaria**[cite: 4, 7].

---

## Arquitectura y Stack Tecnológico
* **Framework:** React Native con Expo SDK[cite: 5]
* **Navegación:** React Navigation (Stack Navigator para autenticación y Bottom Tab Navigator para navegación principal)[cite: 5]
* **Almacenamiento Local:** `@react-native-async-storage/async-storage` para persistencia de sesión (`userToken` y `userData`)[cite: 5]
* **Seguridad (Doble JWT):** Cliente HTTP genérico (`src/services/api.js`) que inyecta `x-api-token` y `Authorization: Bearer <token>`, con manejo automático de respuestas HTTP `401`, `403`, `400`, `409` y `429`[cite: 6].

---

## Estructura del Proyecto

```text
src/
├── components/      # Componentes visuales reutilizables (BrandHeader)
├── context/         # Estado global de autenticación (AuthContext)
├── navigation/      # Rutas públicas y protegidas (AppNavigation)
├── screens/         # Pantallas (Login, Register, Catalogo, MisPrestamos, Perfil)
├── services/        # Cliente HTTP genérico (apiFetch)
└── utils/           # Paleta de colores y constantes de diseño (theme.js)