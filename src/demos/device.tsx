import * as Battery from 'expo-battery';
import * as Brightness from 'expo-brightness';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Localization from 'expo-localization';
import * as Network from 'expo-network';
import { Accelerometer, Barometer, Gyroscope, Magnetometer } from 'expo-sensors';
import React, { useEffect, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { Body, Button, Info, Page, Row, Section, usePalette } from '@/components/kit';

export function DeviceDemo() {
  return (
    <Page>
      <Section title="Device" note="expo-device">
        <Info label="Name" value={Device.deviceName} />
        <Info label="Model" value={`${Device.modelName ?? '—'} (${Device.modelId ?? '—'})`} />
        <Info label="Type" value={Device.DeviceType[Device.deviceType ?? 0]} />
        <Info label="OS" value={`${Device.osName} ${Device.osVersion}`} />
        <Info label="Year class" value={Device.deviceYearClass} />
        <Info label="Memory" value={Device.totalMemory ? `${(Device.totalMemory / 1024 ** 3).toFixed(1)} GB` : null} />
        <Info label="Physical device" value={Device.isDevice ? 'yes' : 'simulator'} />
      </Section>
      <Section title="App" note="expo-constants">
        <Info label="Name" value={Constants.expoConfig?.name} />
        <Info label="Version" value={Constants.expoConfig?.version} />
        <Info label="SDK" value={Constants.expoConfig?.sdkVersion} />
        <Info label="Execution" value={Constants.executionEnvironment} />
        <Info label="Status bar height" value={`${Constants.statusBarHeight} pt`} />
        <Info label="Platform" value={`${Platform.OS} ${Platform.Version}`} />
      </Section>
    </Page>
  );
}

export function BatteryDemo() {
  const level = Battery.useBatteryLevel();
  const state = Battery.useBatteryState();
  const lowPower = Battery.useLowPowerMode();
  const p = usePalette();
  const pct = level >= 0 ? Math.round(level * 100) : null;
  return (
    <Page>
      <Section title="Battery" note="Values update live while the app is open.">
        <View style={[styles.battery, { borderColor: p.text }]}>
          <View style={{ width: `${pct ?? 0}%`, backgroundColor: lowPower ? '#FFD60A' : (pct ?? 0) < 20 ? p.danger : p.success, borderRadius: 4 }} />
          <Text style={[styles.batteryText, { color: p.text }]}>{pct === null ? '—' : `${pct}%`}</Text>
        </View>
        <Info label="State" value={Battery.BatteryState[state]} />
        <Info label="Low Power Mode" value={lowPower ? 'on' : 'off'} />
      </Section>
    </Page>
  );
}

export function BrightnessDemo() {
  const [value, setValue] = useState<number | null>(null);
  useEffect(() => {
    Brightness.getBrightnessAsync().then(setValue);
  }, []);
  const set = async (v: number) => {
    await Brightness.setBrightnessAsync(v);
    setValue(await Brightness.getBrightnessAsync());
  };
  return (
    <Page>
      <Section title="Screen brightness" note="iOS restores the system brightness when the app goes to the background.">
        <Info label="Current" value={value === null ? null : `${Math.round(value * 100)}%`} />
        <Row>
          {[0.1, 0.4, 0.7, 1].map(v => (
            <Button key={v} title={`${v * 100}%`} onPress={() => set(v)} />
          ))}
        </Row>
      </Section>
    </Page>
  );
}

export function NetworkDemo() {
  const state = Network.useNetworkState();
  const [ip, setIp] = useState<string | null>(null);
  const [airplane, setAirplane] = useState<string>('—');
  useEffect(() => {
    Network.getIpAddressAsync().then(setIp).catch(() => setIp(null));
    if (Platform.OS === 'android') Network.isAirplaneModeEnabledAsync().then(v => setAirplane(v ? 'on' : 'off'));
  }, [state.type]);
  return (
    <Page>
      <Section title="Connection" note="useNetworkState updates when Wi-Fi or cellular changes.">
        <Info label="Type" value={state.type} />
        <Info label="Connected" value={state.isConnected === undefined ? null : state.isConnected ? 'yes' : 'no'} />
        <Info label="Internet reachable" value={state.isInternetReachable === undefined ? null : state.isInternetReachable ? 'yes' : 'no'} />
        <Info label="IP address" value={ip} />
        {Platform.OS === 'android' ? <Info label="Airplane mode" value={airplane} /> : null}
      </Section>
    </Page>
  );
}

export function LocalizationDemo() {
  const locales = Localization.useLocales();
  const calendars = Localization.useCalendars();
  const l = locales[0];
  const c = calendars[0];
  const now = new Date();
  return (
    <Page>
      <Section title="Preferred locale">
        <Info label="Language tag" value={l?.languageTag} />
        <Info label="Region" value={l?.regionCode} />
        <Info label="Text direction" value={l?.textDirection} />
        <Info label="Currency" value={l?.currencyCode ? `${l.currencyCode} (${l.currencySymbol})` : null} />
        <Info label="Measurement" value={l?.measurementSystem} />
        <Info label="Temperature" value={l?.temperatureUnit} />
        <Info label="Decimal / grouping" value={`${l?.decimalSeparator ?? '?'}  ${l?.digitGroupingSeparator ?? '?'}`} />
      </Section>
      <Section title="Calendar">
        <Info label="Calendar" value={c?.calendar} />
        <Info label="Time zone" value={c?.timeZone} />
        <Info label="24-hour clock" value={c?.uses24hourClock ? 'yes' : 'no'} />
        <Info label="First weekday" value={c?.firstWeekday} />
      </Section>
      <Section title="Formatted with Intl" note={`All preferred languages: ${locales.map(x => x.languageTag).join(', ')}`}>
        <Info label="Date" value={now.toLocaleDateString(l?.languageTag, { dateStyle: 'full' })} />
        <Info label="Number" value={(1234567.891).toLocaleString(l?.languageTag)} />
        <Info label="Currency" value={(42.5).toLocaleString(l?.languageTag, { style: 'currency', currency: l?.currencyCode ?? 'USD' })} />
      </Section>
    </Page>
  );
}

type Vec = { x: number; y: number; z: number };

function useSensor(sensor: typeof Accelerometer | typeof Gyroscope | typeof Magnetometer, interval = 100) {
  const [data, setData] = useState<Vec | null>(null);
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    let sub: { remove: () => void } | undefined;
    sensor.isAvailableAsync().then(ok => {
      setAvailable(ok);
      if (!ok) return;
      sensor.setUpdateInterval(interval);
      sub = sensor.addListener(d => setData({ x: d.x, y: d.y, z: d.z }));
    });
    return () => sub?.remove();
  }, [sensor, interval]);
  return { data, available };
}

function Bars({ v, scale }: { v: Vec | null; scale: number }) {
  const p = usePalette();
  return (
    <View>
      {(['x', 'y', 'z'] as const).map((k, i) => {
        const value = v ? v[k] : 0;
        const w = Math.min(50, Math.abs(value / scale) * 50);
        return (
          <View key={k} style={styles.barRow}>
            <Text style={{ color: p.textSecondary, width: 18 }}>{k}</Text>
            <View style={[styles.barTrack, { backgroundColor: p.backgroundElement }]}>
              <View style={{ position: 'absolute', left: value < 0 ? `${50 - w}%` : '50%', width: `${w}%`, top: 0, bottom: 0, backgroundColor: ['#FF453A', '#30D158', '#0A84FF'][i], borderRadius: 3 }} />
            </View>
            <Text style={{ color: p.text, width: 64, textAlign: 'right', fontVariant: ['tabular-nums'] }}>{value.toFixed(2)}</Text>
          </View>
        );
      })}
    </View>
  );
}

export function SensorsDemo() {
  const acc = useSensor(Accelerometer);
  const gyro = useSensor(Gyroscope);
  const mag = useSensor(Magnetometer, 200);
  const [pressure, setPressure] = useState<number | null>(null);
  useEffect(() => {
    let sub: { remove: () => void } | undefined;
    Barometer.isAvailableAsync().then(ok => {
      if (ok) sub = Barometer.addListener(d => setPressure(d.pressure));
    });
    return () => sub?.remove();
  }, []);
  return (
    <Page>
      <Section title="Accelerometer (g)" note="Tilt the phone.">
        {acc.available === false ? <Body>Not available on this device.</Body> : <Bars v={acc.data} scale={1.5} />}
      </Section>
      <Section title="Gyroscope (rad/s)" note="Rotate the phone.">
        {gyro.available === false ? <Body>Not available on this device.</Body> : <Bars v={gyro.data} scale={5} />}
      </Section>
      <Section title="Magnetometer (µT)">
        {mag.available === false ? <Body>Not available on this device.</Body> : <Bars v={mag.data} scale={100} />}
      </Section>
      <Section title="Barometer">
        <Info label="Air pressure" value={pressure === null ? 'not available' : `${pressure.toFixed(1)} hPa`} />
      </Section>
    </Page>
  );
}

const styles = StyleSheet.create({
  battery: { height: 44, borderWidth: 2, borderRadius: 8, padding: 3, flexDirection: 'row', marginBottom: 12 },
  batteryText: { position: 'absolute', alignSelf: 'center', left: 0, right: 0, textAlign: 'center', fontSize: 17, fontWeight: '700' },
  barRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 6 },
  barTrack: { flex: 1, height: 14, borderRadius: 3, marginHorizontal: 8, overflow: 'hidden' },
});
