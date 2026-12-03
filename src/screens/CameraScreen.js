import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useIsFocused } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function CameraScreen() {
  const { theme } = useTheme();
  const [permission, requestPermission] = useCameraPermissions(); // estado da permissão + função para pedir
  const [facing, setFacing] = useState('back');                   // 'back' (traseira) ou 'front' (frontal)
  const [photo, setPhoto] = useState(null);                       // guarda a foto tirada (ou null)
  const [busy, setBusy] = useState(false);
  const cameraRef = useRef(null);                                 // "controle remoto" da câmera
  const isFocused = useIsFocused();                               // só liga a câmera quando a aba está visível

  // 1) Ainda carregando o estado da permissão
  if (!permission) return <View style={{ flex: 1, backgroundColor: theme.bg }} />;

  // 2) Sem permissão: explica e pede
  if (!permission.granted) {
    return (
      <View style={[styles.center, { backgroundColor: theme.bg }]}>
        <Text style={{ fontSize: 56 }}>📷</Text>
        <Text style={[styles.msg, { color: theme.text }]}>Precisamos da sua permissão para usar a câmera.</Text>
        <TouchableOpacity style={[styles.btn, { backgroundColor: theme.primary }]} onPress={requestPermission}>
          <Text style={styles.btnText}>Permitir câmera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 3) Já tirou foto: mostra o preview
  if (photo) {
    return (
      <View style={[styles.flex, { backgroundColor: theme.bg }]}>
        <Image source={{ uri: photo.uri }} style={styles.flex} resizeMode="contain" />
        <TouchableOpacity style={[styles.btn, styles.retake, { backgroundColor: theme.primary }]} onPress={() => setPhoto(null)}>
          <Text style={styles.btnText}>Tirar outra</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (!cameraRef.current || busy) return;
    try {
      setBusy(true);
      const result = await cameraRef.current.takePictureAsync({ quality: 0.8 }); // devolve { uri, width, height }
      setPhoto(result);
    } finally {
      setBusy(false);
    }
  };

  // 4) Câmera ao vivo
  return (
    <View style={styles.flex}>
      {isFocused && <CameraView ref={cameraRef} style={styles.flex} facing={facing} />}
      <View style={styles.controls}>
        <TouchableOpacity style={styles.side} onPress={() => setFacing((f) => (f === 'back' ? 'front' : 'back'))}>
          <Ionicons name="camera-reverse" size={32} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.shutter} onPress={takePicture}>
          {busy ? <ActivityIndicator color="#000" /> : <View style={styles.shutterInner} />}
        </TouchableOpacity>
        <View style={styles.side} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  msg: { fontSize: 16, textAlign: 'center', marginVertical: 16 },
  btn: { paddingVertical: 12, paddingHorizontal: 24, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700' },
  retake: { margin: 16 },
  controls: { position: 'absolute', bottom: 24, left: 0, right: 0, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  side: { width: 56, alignItems: 'center' },
  shutter: { width: 76, height: 76, borderRadius: 38, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
  shutterInner: { width: 62, height: 62, borderRadius: 31, borderWidth: 3, borderColor: '#000' },
});
