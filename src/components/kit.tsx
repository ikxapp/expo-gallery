import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type Palette = Record<keyof (typeof Colors)['light'], string> & { accent: string; danger: string; success: string; grouped: string; card: string; separator: string };

export function usePalette(): Palette {
  const dark = useColorScheme() === 'dark';
  const base = Colors[dark ? 'dark' : 'light'];
  return {
    ...base,
    accent: '#208AEF',
    danger: dark ? '#FF453A' : '#FF3B30',
    success: dark ? '#30D158' : '#34C759',
    grouped: dark ? '#000000' : '#F2F2F7',
    card: dark ? '#1C1C1E' : '#FFFFFF',
    separator: dark ? '#38383A' : '#D1D1D6',
  };
}

/** Scrollable demo body; insets follow the native large-title header. */
export function Page({ children }: { children: React.ReactNode }) {
  const p = usePalette();
  return (
    <ScrollView
      style={{ backgroundColor: p.grouped }}
      contentContainerStyle={styles.page}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}

export function Section({ title, note, children, style }: { title?: string; note?: string; children: React.ReactNode; style?: ViewStyle }) {
  const p = usePalette();
  return (
    <View style={styles.section}>
      {title ? <Text style={[styles.sectionTitle, { color: p.textSecondary }]}>{title.toUpperCase()}</Text> : null}
      <View style={[styles.card, { backgroundColor: p.card }, style]}>{children}</View>
      {note ? <Text style={[styles.note, { color: p.textSecondary }]}>{note}</Text> : null}
    </View>
  );
}

/** A key / value row for read-only information. */
export function Info({ label, value }: { label: string; value: React.ReactNode }) {
  const p = usePalette();
  return (
    <View style={[styles.info, { borderBottomColor: p.separator }]}>
      <Text style={{ color: p.textSecondary, fontSize: 15 }}>{label}</Text>
      <Text style={{ color: p.text, fontSize: 15, flexShrink: 1, textAlign: 'right', marginLeft: 12, fontVariant: ['tabular-nums'] }} selectable>
        {value === null || value === undefined || value === '' ? '—' : value}
      </Text>
    </View>
  );
}

export function Body({ children, secondary }: { children: React.ReactNode; secondary?: boolean }) {
  const p = usePalette();
  return <Text style={{ color: secondary ? p.textSecondary : p.text, fontSize: secondary ? 13 : 16, lineHeight: secondary ? 18 : 22, marginTop: secondary ? 6 : 0 }}>{children}</Text>;
}

type Kind = 'filled' | 'tinted' | 'danger';

export function Button({ title, onPress, kind = 'tinted', disabled }: { title: string; onPress?: () => void; kind?: Kind; disabled?: boolean }) {
  const p = usePalette();
  const bg = kind === 'filled' ? p.accent : kind === 'danger' ? p.danger : p.accent + '22';
  const fg = kind === 'tinted' ? p.accent : '#fff';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.button, { backgroundColor: bg, opacity: disabled ? 0.4 : pressed ? 0.6 : 1 }]}>
      <Text style={{ color: fg, fontSize: 16, fontWeight: '600' }}>{title}</Text>
    </Pressable>
  );
}

export function Row({ children }: { children: React.ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

/** Shown when a module needs a permission the user has not granted. */
export function PermissionGate({ granted, canAsk, onRequest, what, children }: { granted: boolean | null; canAsk: boolean; onRequest: () => void; what: string; children: React.ReactNode }) {
  if (granted) return <>{children}</>;
  return (
    <Section note={canAsk ? undefined : `Access was denied. Allow ${what} in Settings to try this demo.`}>
      <Body>This demo needs access to {what}.</Body>
      <View style={{ marginTop: 12 }}>
        <Button title={canAsk ? `Allow ${what}` : 'Open Settings'} kind="filled" onPress={onRequest} />
      </View>
    </Section>
  );
}

export const styles = StyleSheet.create({
  page: { padding: 16, paddingBottom: 120 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 13, marginLeft: 12, marginBottom: 6 },
  card: { borderRadius: 12, padding: 16, overflow: 'hidden' },
  note: { fontSize: 13, lineHeight: 18, marginTop: 6, marginHorizontal: 12 },
  info: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9, borderBottomWidth: StyleSheet.hairlineWidth },
  button: { alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 9, borderRadius: 10, marginRight: 8, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', marginTop: 12 },
});
