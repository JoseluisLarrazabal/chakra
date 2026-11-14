import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Platform, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import WebView from 'react-native-webview/lib/WebView.android'; // shortcut: los tipos de la raíz de la librería no compilan; solo Android.

const TEXTS = {
  noUrlTitle: 'Falta la dirección de la app web',
  noUrlBody: 'Crea el archivo app/.env.local con EXPO_PUBLIC_WEB_URL=http://TU-IP:5173 y reinicia Expo. Los pasos están en app/README.md.',
  errorTitle: 'No se pudo abrir CHAKRA',
  errorBody: 'Revisa tu conexión a internet y que el servidor de la app esté encendido.',
  retry: 'Reintentar',
};

const WEB_URL = process.env.EXPO_PUBLIC_WEB_URL;
// shortcut: sin react-native-safe-area-context solo se cubre la barra de estado; si la barra de gestos tapa la web, añadir esa librería.
const TOP = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 0) : 44;

export default function App() {
  const web = useRef<any>(null);
  const canGoBack = useRef(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!canGoBack.current) return false;
      web.current?.goBack();
      return true;
    });
    return () => sub.remove();
  }, []);

  const retry = useCallback(() => {
    setFailed(false);
    setLoading(true);
    web.current?.reload();
  }, []);

  if (!WEB_URL) {
    return (
      <View style={[styles.center, { paddingTop: TOP }]}>
        <Text style={styles.title}>{TEXTS.noUrlTitle}</Text>
        <Text style={styles.body}>{TEXTS.noUrlBody}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.fill, { paddingTop: TOP }]}>
      <WebView
        ref={web}
        source={{ uri: WEB_URL }}
        style={styles.fill}
        onNavigationStateChange={(s) => { canGoBack.current = s.canGoBack; }}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => setFailed(true)}
        onHttpError={() => setFailed(true)}
      />
      {loading && !failed && (
        <View style={[styles.center, styles.overlay, { top: TOP }]}>
          <ActivityIndicator size="large" />
        </View>
      )}
      {failed && (
        <View style={[styles.center, styles.overlay, { top: TOP }]}>
          <Text style={styles.title}>{TEXTS.errorTitle}</Text>
          <Text style={styles.body}>{TEXTS.errorBody}</Text>
          <Pressable accessibilityRole="button" style={styles.button} onPress={retry}>
            <Text style={styles.buttonText}>{TEXTS.retry}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#fff' },
  overlay: { position: 'absolute', left: 0, right: 0, bottom: 0 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  body: { fontSize: 16, textAlign: 'center', marginBottom: 16 },
  button: { minHeight: 48, minWidth: 160, paddingHorizontal: 24, borderRadius: 8, backgroundColor: '#1b5e20', alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
