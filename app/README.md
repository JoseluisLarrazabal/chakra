# CHAKRA · cascarón Expo

Muestra la app web (`web/`) dentro de un `WebView`. No tiene pantallas propias.

## Requisitos
- Node 20 o más nuevo y la app Expo Go en el celular (Android).
- SDK de Expo 58 (`expo ~58.0`, React Native 0.88, `react-native-webview` 14.0.1). Expo Go debe ser la versión que soporta el SDK 58; si no, la app no abre.
- Celular y computadora en la misma red wifi.

## Pasos
1. Levanta la web visible en la red: `cd web && npm run dev -- --host` (anota la IP que muestra, p. ej. `http://192.168.1.10:5173`).
2. En `app/`: `cp .env.example .env.local` y pon tu IP en `EXPO_PUBLIC_WEB_URL`.
3. `cd app && npm install && npx expo start`.
4. Escanea el QR con Expo Go.

Si cambias `.env.local`, reinicia `expo start` (con `-c` si no lo toma).
