import { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, Pressable, StyleSheet, Text, ToastAndroid, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import WebView from 'react-native-webview/lib/WebView.android'; // shortcut: los tipos de la raíz de la librería no compilan; solo Android.

const TEXTS = {
  esTitle: 'No se pudo abrir CHAKRA',
  esBody: 'Revise su conexión a internet y vuelva a intentar.',
  enTitle: 'CHAKRA could not open',
  enBody: 'Check your internet connection and try again.',
  retry: 'Reintentar · Retry',
  exitHint: 'Presione atrás otra vez para salir · Press back again to exit',
};

const WEB_URL = process.env.EXPO_PUBLIC_WEB_URL || 'https://chakra-wheat.vercel.app';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Screen />
    </SafeAreaProvider>
  );
}

function Screen() {
  const web = useRef<any>(null);
  const canGoBack = useRef(false);
  const lastBackAt = useRef(0);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!canGoBack.current) {
        const now = Date.now();
        if (now - lastBackAt.current < 2000) return false;
        lastBackAt.current = now;
        ToastAndroid.show(TEXTS.exitHint, ToastAndroid.SHORT);
        return true;
      }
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

  return (
    <SafeAreaView style={styles.fill}>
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
        <View style={[styles.center, styles.overlay]}>
          <ActivityIndicator size="large" />
        </View>
      )}
      {failed && (
        <View style={[styles.center, styles.overlay]}>
          <Text accessibilityLanguage="es" style={styles.title}>{TEXTS.esTitle}</Text>
          <Text accessibilityLanguage="es" style={styles.body}>{TEXTS.esBody}</Text>
          <Text accessibilityLanguage="en" style={styles.title}>{TEXTS.enTitle}</Text>
          <Text accessibilityLanguage="en" style={styles.body}>{TEXTS.enBody}</Text>
          <Pressable accessibilityRole="button" style={styles.button} onPress={retry}>
            <Text style={styles.buttonText}>{TEXTS.retry}</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#f7f5f0' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#f7f5f0' },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 8, textAlign: 'center' },
  body: { fontSize: 16, textAlign: 'center', marginBottom: 16 },
  button: { minHeight: 48, minWidth: 160, paddingHorizontal: 24, borderRadius: 8, backgroundColor: '#4a1942', alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
