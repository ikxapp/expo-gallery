import Constants from 'expo-constants';
import * as WebBrowser from 'expo-web-browser';
import { Platform, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Body, Button, Info, Page, Row, Section, usePalette } from '@/components/kit';
import { allDemos, groups } from '@/demos';

export default function AboutScreen() {
  const p = usePalette();
  const insets = useSafeAreaInsets();
  const rn = Platform.constants.reactNativeVersion;
  return (
    <View style={{ flex: 1, paddingTop: insets.top, backgroundColor: p.grouped }}>
      <Page>
        <Text style={{ color: p.text, fontSize: 34, fontWeight: '700', marginBottom: 16 }}>About</Text>
        <Section>
          <Body>
            Expo Gallery shows {allDemos.length} Expo SDK modules in {groups.length} groups. Each screen uses one module the way an app would, with its permissions,
            events and native views.
          </Body>
        </Section>
        <Section title="Build">
          <Info label="App version" value={Constants.expoConfig?.version} />
          <Info label="Expo SDK" value={Constants.expoConfig?.sdkVersion} />
          <Info label="React Native" value={`${rn.major}.${rn.minor}.${rn.patch}`} />
          <Info label="Navigation" value="Expo Router (native tabs, native stack)" />
        </Section>
        <Section title="Links">
          <Row>
            <Button title="Source code" kind="filled" onPress={() => WebBrowser.openBrowserAsync('https://github.com/kxbuild/expo-gallery')} />
            <Button title="Expo SDK docs" onPress={() => WebBrowser.openBrowserAsync('https://docs.expo.dev/versions/latest/')} />
          </Row>
        </Section>
      </Page>
    </View>
  );
}
