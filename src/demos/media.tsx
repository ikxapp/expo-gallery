import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import * as Linking from 'expo-linking';
import * as Location from 'expo-location';
import * as Speech from 'expo-speech';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { Body, Button, Info, Page, PermissionGate, Row, Section, usePalette } from '@/components/kit';

export function CameraDemo() {
  const [permission, requestPermission] = useCameraPermissions();
  const camera = useRef<CameraView>(null);
  const [facing, setFacing] = useState<CameraType>('back');
  const [torch, setTorch] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [code, setCode] = useState<string | null>(null);

  if (!permission) return <Page><Body secondary>Checking camera permission…</Body></Page>;

  return (
    <Page>
      <PermissionGate
        granted={permission.granted}
        canAsk={permission.canAskAgain}
        what="the camera"
        onRequest={() => (permission.canAskAgain ? requestPermission() : Linking.openSettings())}>
        <Section title="Preview" note="Point the camera at a QR code to scan it." style={{ padding: 0 }}>
          <CameraView
            ref={camera}
            style={styles.camera}
            facing={facing}
            enableTorch={torch}
            barcodeScannerSettings={{ barcodeTypes: ['qr', 'ean13', 'code128'] }}
            onBarcodeScanned={r => setCode(`${r.type}: ${r.data}`)}
          />
        </Section>
        <Row>
          <Button title="Take photo" kind="filled" onPress={async () => setPhoto((await camera.current?.takePictureAsync({ quality: 0.7 }))?.uri ?? null)} />
          <Button title={facing === 'back' ? 'Front camera' : 'Back camera'} onPress={() => setFacing(f => (f === 'back' ? 'front' : 'back'))} />
          <Button title={torch ? 'Torch off' : 'Torch on'} onPress={() => setTorch(t => !t)} />
        </Row>
        <Section title="Last scanned code">
          <Body>{code ?? 'Nothing scanned yet.'}</Body>
        </Section>
        {photo ? (
          <Section title="Last photo" style={{ padding: 0 }}>
            <Image source={{ uri: photo }} style={{ height: 300 }} contentFit="cover" />
          </Section>
        ) : null}
      </PermissionGate>
    </Page>
  );
}

export function ImagePickerDemo() {
  const p = usePalette();
  const [images, setImages] = useState<ImagePicker.ImagePickerAsset[]>([]);
  const [status, setStatus] = useState('—');

  const pick = async (multiple: boolean, editing: boolean) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: multiple,
      selectionLimit: multiple ? 6 : 1,
      allowsEditing: editing,
      aspect: editing ? [1, 1] : undefined,
      quality: 0.8,
    });
    setStatus(result.canceled ? 'Canceled' : `Picked ${result.assets.length}`);
    if (!result.canceled) setImages(result.assets);
  };

  const shoot = async () => {
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (!perm.granted) return setStatus('Camera access denied');
    const result = await ImagePicker.launchCameraAsync({ quality: 0.8 });
    setStatus(result.canceled ? 'Canceled' : 'Photo taken');
    if (!result.canceled) setImages(result.assets);
  };

  return (
    <Page>
      <Section title="Photo library" note={`Result: ${status}. The system picker needs no photo library permission.`}>
        <Row>
          <Button title="Pick one" kind="filled" onPress={() => pick(false, false)} />
          <Button title="Pick several" onPress={() => pick(true, false)} />
          <Button title="Pick and crop" onPress={() => pick(false, true)} />
          <Button title="Take a photo" onPress={shoot} />
        </Row>
      </Section>
      {images.length > 0 ? (
        <Section title="Selected">
          <View style={styles.grid}>
            {images.map(a => (
              <View key={a.uri} style={styles.gridCell}>
                <Image source={{ uri: a.uri }} style={{ flex: 1, borderRadius: 8, backgroundColor: p.backgroundElement }} contentFit="cover" />
                <Text style={{ color: p.textSecondary, fontSize: 11, marginTop: 4 }}>
                  {a.width}×{a.height}
                </Text>
              </View>
            ))}
          </View>
        </Section>
      ) : null}
    </Page>
  );
}

export function SpeechDemo() {
  const p = usePalette();
  const [text, setText] = useState('Hello! This sentence is read aloud by the system speech synthesizer.');
  const [speaking, setSpeaking] = useState(false);
  const [rate, setRate] = useState(1);
  const [voices, setVoices] = useState<Speech.Voice[]>([]);
  useEffect(() => {
    Speech.getAvailableVoicesAsync().then(setVoices);
  }, []);
  const say = (language?: string, phrase = text) => {
    Speech.stop();
    setSpeaking(true);
    Speech.speak(phrase, { language, rate, onDone: () => setSpeaking(false), onStopped: () => setSpeaking(false), onError: () => setSpeaking(false) });
  };
  return (
    <Page>
      <Section title="Text to speech" note={`${voices.length} voices installed on this device.`}>
        <TextInput
          value={text}
          onChangeText={setText}
          multiline
          style={[styles.input, { color: p.text, backgroundColor: p.backgroundElement }]}
        />
        <Row>
          <Button title={speaking ? 'Speaking…' : 'Speak'} kind="filled" onPress={() => say()} />
          <Button title="Stop" kind="danger" onPress={() => Speech.stop()} />
        </Row>
        <Row>
          {[0.5, 1, 1.5].map(r => (
            <Button key={r} title={`Rate ${r}`} kind={r === rate ? 'filled' : 'tinted'} onPress={() => setRate(r)} />
          ))}
        </Row>
      </Section>
      <Section title="Other languages">
        <Row>
          <Button title="中文" onPress={() => say('zh-CN', '你好，欢迎使用 Expo Gallery。')} />
          <Button title="日本語" onPress={() => say('ja-JP', 'こんにちは、エキスポギャラリーへようこそ。')} />
          <Button title="Français" onPress={() => say('fr-FR', 'Bonjour et bienvenue dans Expo Gallery.')} />
          <Button title="Deutsch" onPress={() => say('de-DE', 'Hallo und willkommen bei Expo Gallery.')} />
        </Row>
      </Section>
    </Page>
  );
}

export function LocationDemo() {
  const [permission, requestPermission] = Location.useForegroundPermissions();
  const [position, setPosition] = useState<Location.LocationObject | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [heading, setHeading] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!permission?.granted) return;
    let sub: Location.LocationSubscription | undefined;
    Location.watchHeadingAsync(h => setHeading(h.trueHeading >= 0 ? h.trueHeading : h.magHeading)).then(s => (sub = s));
    return () => sub?.remove();
  }, [permission?.granted]);

  const locate = async () => {
    setBusy(true);
    setError(null);
    try {
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setPosition(pos);
      const [place] = await Location.reverseGeocodeAsync(pos.coords);
      setAddress(place ? [place.name, place.city, place.region, place.country].filter(Boolean).join(', ') : null);
    } catch (e) {
      setError(String(e));
    } finally {
      setBusy(false);
    }
  };

  if (!permission) return <Page><Body secondary>Checking location permission…</Body></Page>;

  return (
    <Page>
      <PermissionGate granted={permission.granted} canAsk={permission.canAskAgain} what="your location" onRequest={() => (permission.canAskAgain ? requestPermission() : Linking.openSettings())}>
        <Section title="Current position" note={error ?? 'Location services must be on. The address comes from the system geocoder.'}>
          <Info label="Latitude" value={position?.coords.latitude.toFixed(5)} />
          <Info label="Longitude" value={position?.coords.longitude.toFixed(5)} />
          <Info label="Accuracy" value={position ? `±${Math.round(position.coords.accuracy ?? 0)} m` : null} />
          <Info label="Altitude" value={position?.coords.altitude != null ? `${Math.round(position.coords.altitude)} m` : null} />
          <Info label="Address" value={address} />
          <Row>
            <Button title={busy ? 'Locating…' : 'Locate me'} kind="filled" disabled={busy} onPress={locate} />
          </Row>
        </Section>
        <Section title="Compass">
          <View style={{ alignItems: 'center' }}>
            <View style={[styles.compass, { transform: [{ rotate: `${-(heading ?? 0)}deg` }] }]}>
              <Text style={styles.north}>N</Text>
            </View>
            <Text style={{ color: '#888', marginTop: 8, fontVariant: ['tabular-nums'] }}>{heading === null ? '—' : `${Math.round(heading)}°`}</Text>
          </View>
        </Section>
      </PermissionGate>
    </Page>
  );
}

const styles = StyleSheet.create({
  camera: { height: 360 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  gridCell: { width: '33.3%', aspectRatio: 0.85, padding: 4 },
  input: { minHeight: 80, borderRadius: 10, padding: 10, fontSize: 16, textAlignVertical: 'top' },
  compass: { width: 120, height: 120, borderRadius: 60, borderWidth: 3, borderColor: '#888', alignItems: 'center' },
  north: { color: '#FF453A', fontWeight: '800', fontSize: 20, marginTop: 6 },
});
