import { BlurView, BlurTint } from 'expo-blur';
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { SymbolView, SFSymbol } from 'expo-symbols';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Info, Page, Row, Section, usePalette } from '@/components/kit';

const scenery = require('@/assets/gallery/scenery.png');

export function HapticsDemo() {
  const [last, setLast] = useState('—');
  const run = (name: string, fn: () => Promise<void>) => () => fn().then(() => setLast(name));
  return (
    <Page>
      <Section title="Impact" note={`Last: ${last}. Haptics need a device with a Taptic Engine and system haptics turned on.`}>
        <Row>
          {(['Light', 'Medium', 'Heavy', 'Soft', 'Rigid'] as const).map(s => (
            <Button key={s} title={s} onPress={run(`impact ${s}`, () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle[s]))} />
          ))}
        </Row>
      </Section>
      <Section title="Notification">
        <Row>
          <Button title="Success" onPress={run('success', () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success))} />
          <Button title="Warning" onPress={run('warning', () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning))} />
          <Button title="Error" kind="danger" onPress={run('error', () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error))} />
        </Row>
      </Section>
      <Section title="Selection">
        <Button title="Selection tick" onPress={run('selection', () => Haptics.selectionAsync())} />
      </Section>
    </Page>
  );
}

const tints: BlurTint[] = ['light', 'dark', 'default', 'prominent', 'systemThinMaterial', 'systemChromeMaterial'];

export function BlurDemo() {
  const [intensity, setIntensity] = useState(60);
  return (
    <Page>
      <Section title="Tints" note={`expo-blur BlurView at intensity ${intensity}.`} style={{ padding: 0 }}>
        <View>
          <Image source={scenery} style={styles.backdrop} contentFit="cover" />
          <View style={styles.blurGrid}>
            {tints.map(t => (
              <BlurView key={t} intensity={intensity} tint={t} style={styles.blurCell}>
                <Text style={styles.blurLabel}>{t}</Text>
              </BlurView>
            ))}
          </View>
        </View>
      </Section>
      <Row>
        {[20, 60, 100].map(v => (
          <Button key={v} title={`Intensity ${v}`} kind={v === intensity ? 'filled' : 'tinted'} onPress={() => setIntensity(v)} />
        ))}
      </Row>
    </Page>
  );
}

export function GradientDemo() {
  return (
    <Page>
      <Section title="Linear" style={{ padding: 0 }}>
        <LinearGradient colors={['#4facfe', '#00f2fe']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.grad} />
      </Section>
      <Section title="Diagonal, three stops" style={{ padding: 0 }}>
        <LinearGradient colors={['#f093fb', '#f5576c', '#ffd200']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.grad} />
      </Section>
      <Section title="Uneven locations" style={{ padding: 0 }}>
        <LinearGradient colors={['#43e97b', '#38f9d7', '#1e3c72']} locations={[0, 0.2, 1]} style={styles.grad} />
      </Section>
      <Section title="Gradient button and fade">
        <LinearGradient colors={['#667eea', '#764ba2']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.gradButton}>
          <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700' }}>Get started</Text>
        </LinearGradient>
        <View style={{ marginTop: 16 }}>
          <Image source={scenery} style={{ height: 140, borderRadius: 10 }} contentFit="cover" />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={[StyleSheet.absoluteFill, { borderRadius: 10, justifyContent: 'flex-end', padding: 12 }]}>
            <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700' }}>Caption over a fade</Text>
          </LinearGradient>
        </View>
      </Section>
    </Page>
  );
}

const symbols: SFSymbol[] = ['heart.fill', 'star.fill', 'bolt.fill', 'cloud.sun.rain.fill', 'airplane', 'bell.badge.fill', 'wifi', 'gamecontroller.fill'];

export function SymbolsDemo() {
  const p = usePalette();
  const [effect, setEffect] = useState<'bounce' | 'pulse' | 'scale' | null>(null);
  return (
    <Page>
      <Section title="SF Symbols" note="expo-symbols renders the system symbol font; each symbol scales with text.">
        <View style={styles.symbolGrid}>
          {symbols.map((name, i) => (
            <View key={name} style={styles.symbolCell}>
              <SymbolView
                name={name}
                size={36}
                tintColor={['#FF453A', '#FFD60A', '#FF9F0A', '#64D2FF', p.accent, '#BF5AF2', '#30D158', p.text][i]}
                animationSpec={effect ? { effect: { type: effect }, repeating: true } : undefined}
              />
              <Text style={{ color: p.textSecondary, fontSize: 10, marginTop: 6 }} numberOfLines={1}>
                {name}
              </Text>
            </View>
          ))}
        </View>
      </Section>
      <Section title="Rendering modes">
        <Row>
          <SymbolView name="cloud.sun.rain.fill" size={44} type="monochrome" tintColor={p.text} />
          <View style={{ width: 20 }} />
          <SymbolView name="cloud.sun.rain.fill" size={44} type="hierarchical" tintColor={p.accent} />
          <View style={{ width: 20 }} />
          <SymbolView name="cloud.sun.rain.fill" size={44} type="multicolor" />
        </Row>
      </Section>
      <Section title="Animation">
        <Row>
          {(['bounce', 'pulse', 'scale'] as const).map(e => (
            <Button key={e} title={e} kind={effect === e ? 'filled' : 'tinted'} onPress={() => setEffect(effect === e ? null : e)} />
          ))}
        </Row>
      </Section>
    </Page>
  );
}

export function GlassDemo() {
  const liquid = isLiquidGlassAvailable();
  const api = isGlassEffectAPIAvailable();
  return (
    <Page>
      <Section title="Availability" note="Liquid Glass needs iOS 26. On earlier versions GlassView renders as a plain view.">
        <Info label="Liquid Glass available" value={liquid ? 'yes' : 'no'} />
        <Info label="Glass effect API" value={api ? 'yes' : 'no'} />
      </Section>
      <Section title="GlassView" style={{ padding: 0 }}>
        <View>
          <Image source={scenery} style={styles.backdrop} contentFit="cover" />
          <View style={[StyleSheet.absoluteFill, { alignItems: 'center', justifyContent: 'center' }]}>
            <GlassView style={styles.glass} glassEffectStyle="regular">
              <Text style={{ fontSize: 18, fontWeight: '600' }}>Regular glass</Text>
            </GlassView>
            <GlassView style={[styles.glass, { marginTop: 12 }]} glassEffectStyle="clear" isInteractive>
              <Text style={{ fontSize: 18, fontWeight: '600' }}>Clear, interactive</Text>
            </GlassView>
          </View>
        </View>
      </Section>
      {!liquid ? (
        <Section title="Fallback">
          <Body>This device shows GlassView without the material. Run the app on iOS 26 to see Liquid Glass.</Body>
        </Section>
      ) : null}
    </Page>
  );
}

const blurhash = 'L6PZfSi_.AyE_3t7t7R**0o#DgR4';

export function ImageDemo() {
  const p = usePalette();
  const [seed, setSeed] = useState(1);
  return (
    <Page>
      <Section title="contentFit" note="expo-image with a bundled image in a 100×70 frame.">
        <Row>
          {(['cover', 'contain', 'fill', 'none', 'scale-down'] as const).map(fit => (
            <View key={fit} style={{ marginRight: 10, marginBottom: 10, alignItems: 'center' }}>
              <Image source={scenery} contentFit={fit} style={{ width: 100, height: 70, backgroundColor: p.backgroundElement, borderRadius: 6 }} />
              <Text style={{ color: p.textSecondary, fontSize: 12, marginTop: 4 }}>{fit}</Text>
            </View>
          ))}
        </Row>
      </Section>
      <Section title="Remote image with placeholder" note="A blurhash placeholder shows until the download finishes, then a cross-dissolve transition. Needs a network connection.">
        <Image
          source={{ uri: `https://picsum.photos/seed/expo-gallery-${seed}/800/500` }}
          placeholder={{ blurhash }}
          transition={600}
          contentFit="cover"
          cachePolicy="memory-disk"
          style={{ height: 200, borderRadius: 10 }}
        />
        <Row>
          <Button title="Load another" onPress={() => setSeed(s => s + 1)} />
          <Button title="Clear cache" onPress={() => Promise.all([Image.clearMemoryCache(), Image.clearDiskCache()])} />
        </Row>
      </Section>
      <Section title="Shapes and tint">
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <Image source={scenery} style={{ width: 90, height: 90, borderRadius: 45, marginRight: 12 }} />
          <Image source={scenery} style={{ width: 90, height: 90, borderRadius: 20, marginRight: 12 }} blurRadius={8} />
          <Image source={scenery} style={{ width: 90, height: 90, borderRadius: 20, marginRight: 12 }} tintColor={p.accent} />
        </ScrollView>
      </Section>
    </Page>
  );
}

const styles = StyleSheet.create({
  backdrop: { height: 280, width: '100%' },
  blurGrid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, flexDirection: 'row', flexWrap: 'wrap', padding: 10 },
  blurCell: { width: '50%', height: '33.3%', borderWidth: 5, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', borderRadius: 14 },
  blurLabel: { fontSize: 13, fontWeight: '600', color: '#fff', textShadowColor: '#0008', textShadowRadius: 4 },
  grad: { height: 90 },
  gradButton: { borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  symbolGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  symbolCell: { width: '25%', alignItems: 'center', paddingVertical: 12 },
  glass: { paddingHorizontal: 28, paddingVertical: 16, borderRadius: 24 },
});
