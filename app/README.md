# CHAKRA · cascarón Expo

Muestra la app web (`web/`) dentro de un `WebView`. No tiene pantallas propias.

## Requisitos
- Node 20 o más nuevo y la app Expo Go en el celular (Android).
- SDK de Expo 58 (`expo ~58.0`, React Native 0.88, `react-native-webview` 14.0.1). Expo Go debe ser la versión que soporta el SDK 58; si no, la app no abre.
- Celular y computadora en la misma red wifi.

## Pasos
Por defecto la app abre la web pública (`https://chakra-wheat.vercel.app`); con eso basta: `cd app && npm install && npx expo start` y escanea el QR con Expo Go. Lo siguiente es **opcional**, solo para apuntar a un servidor local:

1. Levanta la web visible en la red: `cd web && npm run dev -- --host` (anota la IP que muestra, p. ej. `http://192.168.1.10:5173`).
2. En `app/`: `cp .env.example .env.local` y pon tu IP en `EXPO_PUBLIC_WEB_URL` (opcional).
3. `cd app && npm install && npx expo start`.
4. Escanea el QR con Expo Go.

Si cambias `.env.local`, reinicia `expo start` (con `-c` si no lo toma).

## APK (instalable en Android)
Perfil `preview` de `eas.json`: genera un APK de distribución interna con `EXPO_PUBLIC_WEB_URL=https://chakra-wheat.vercel.app`. Hace falta una cuenta de Expo. Desde `app/`:

1. `npx eas-cli login`
2. `npx eas-cli init` (una sola vez; crea el proyecto en tu cuenta y escribe `extra.eas.projectId` en `app.json`, que se commitea)
3. `npx eas-cli build --platform android --profile preview`

Al terminar, el comando muestra un enlace al APK (también está en la página del build en expo.dev). Ábrelo en el celular, descarga e instala el APK (Android pedirá permitir instalar apps de esa fuente). Alternativa: `adb install archivo.apk` con el celular conectado por USB.
