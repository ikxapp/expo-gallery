import type { SFSymbol } from 'expo-symbols';
import type React from 'react';

import { ClipboardDemo, CryptoDemo, FileSystemDemo, SecureStoreDemo, SQLiteDemo, WebBrowserDemo } from './data';
import { BatteryDemo, BrightnessDemo, DeviceDemo, LocalizationDemo, NetworkDemo, SensorsDemo } from './device';
import { BlurDemo, GlassDemo, GradientDemo, HapticsDemo, ImageDemo, SymbolsDemo } from './graphics';
import { CameraDemo, ImagePickerDemo, LocationDemo, SpeechDemo } from './media';

export type Demo = {
  id: string;
  title: string;
  module: string;
  summary: string;
  symbol: SFSymbol;
  color: string;
  component: React.ComponentType;
};

export type Group = { title: string; demos: Demo[] };

export const groups: Group[] = [
  {
    title: 'Interface',
    demos: [
      { id: 'image', title: 'Image', module: 'expo-image', summary: 'contentFit, blurhash placeholder, transitions, cache', symbol: 'photo', color: '#FF9F0A', component: ImageDemo },
      { id: 'symbols', title: 'SF Symbols', module: 'expo-symbols', summary: 'System symbols, rendering modes, animations', symbol: 'star.square.on.square', color: '#0A84FF', component: SymbolsDemo },
      { id: 'blur', title: 'Blur', module: 'expo-blur', summary: 'BlurView tints and intensity', symbol: 'drop.halffull', color: '#64D2FF', component: BlurDemo },
      { id: 'gradient', title: 'Linear Gradient', module: 'expo-linear-gradient', summary: 'Directions, stops, gradient buttons and fades', symbol: 'paintpalette', color: '#BF5AF2', component: GradientDemo },
      { id: 'glass', title: 'Glass Effect', module: 'expo-glass-effect', summary: 'Liquid Glass views on iOS 26', symbol: 'square.on.square', color: '#5E5CE6', component: GlassDemo },
      { id: 'haptics', title: 'Haptics', module: 'expo-haptics', summary: 'Impact, notification and selection feedback', symbol: 'hand.tap', color: '#FF375F', component: HapticsDemo },
    ],
  },
  {
    title: 'Device',
    demos: [
      { id: 'device', title: 'Device & App', module: 'expo-device · expo-constants', summary: 'Model, OS, memory, app config', symbol: 'iphone', color: '#8E8E93', component: DeviceDemo },
      { id: 'battery', title: 'Battery', module: 'expo-battery', summary: 'Level, charging state, Low Power Mode', symbol: 'battery.75percent', color: '#30D158', component: BatteryDemo },
      { id: 'brightness', title: 'Brightness', module: 'expo-brightness', summary: 'Read and set screen brightness', symbol: 'sun.max', color: '#FFD60A', component: BrightnessDemo },
      { id: 'network', title: 'Network', module: 'expo-network', summary: 'Connection type, reachability, IP address', symbol: 'wifi', color: '#0A84FF', component: NetworkDemo },
      { id: 'localization', title: 'Localization', module: 'expo-localization', summary: 'Locales, region, calendar, time zone', symbol: 'globe', color: '#32ADE6', component: LocalizationDemo },
      { id: 'sensors', title: 'Sensors', module: 'expo-sensors', summary: 'Accelerometer, gyroscope, magnetometer, barometer', symbol: 'gyroscope', color: '#FF6482', component: SensorsDemo },
    ],
  },
  {
    title: 'Media & Location',
    demos: [
      { id: 'camera', title: 'Camera', module: 'expo-camera', summary: 'Preview, photos, torch, QR and barcode scanning', symbol: 'camera', color: '#636366', component: CameraDemo },
      { id: 'imagepicker', title: 'Image Picker', module: 'expo-image-picker', summary: 'Pick, crop or shoot photos', symbol: 'photo.on.rectangle', color: '#FF9F0A', component: ImagePickerDemo },
      { id: 'speech', title: 'Speech', module: 'expo-speech', summary: 'Text to speech in many languages', symbol: 'waveform', color: '#BF5AF2', component: SpeechDemo },
      { id: 'location', title: 'Location', module: 'expo-location', summary: 'Position, reverse geocoding, compass', symbol: 'location', color: '#0A84FF', component: LocationDemo },
    ],
  },
  {
    title: 'Data',
    demos: [
      { id: 'sqlite', title: 'SQLite', module: 'expo-sqlite', summary: 'A persistent to-do list', symbol: 'cylinder.split.1x2', color: '#34C759', component: SQLiteDemo },
      { id: 'filesystem', title: 'File System', module: 'expo-file-system · expo-sharing', summary: 'Write, read, list, share and delete files', symbol: 'folder', color: '#0A84FF', component: FileSystemDemo },
      { id: 'securestore', title: 'Secure Store', module: 'expo-secure-store', summary: 'Keychain-backed key / value storage', symbol: 'lock', color: '#FF9F0A', component: SecureStoreDemo },
      { id: 'crypto', title: 'Crypto', module: 'expo-crypto', summary: 'Hashes, UUIDs, random bytes', symbol: 'number', color: '#5E5CE6', component: CryptoDemo },
      { id: 'clipboard', title: 'Clipboard', module: 'expo-clipboard', summary: 'Copy and paste text', symbol: 'doc.on.clipboard', color: '#8E8E93', component: ClipboardDemo },
      { id: 'webbrowser', title: 'Web Browser', module: 'expo-web-browser · expo-sharing', summary: 'In-app Safari and the share sheet', symbol: 'safari', color: '#0A84FF', component: WebBrowserDemo },
    ],
  },
];

export const allDemos = groups.flatMap(g => g.demos);
