import { Stack, useLocalSearchParams } from 'expo-router';
import { Text, View } from 'react-native';

import { usePalette } from '@/components/kit';
import { allDemos } from '@/demos';

export default function DemoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = usePalette();
  const demo = allDemos.find(d => d.id === id);
  if (!demo) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: p.grouped }}>
        <Stack.Screen options={{ title: 'Not found' }} />
        <Text style={{ color: p.textSecondary }}>No demo called “{id}”.</Text>
      </View>
    );
  }
  const Component = demo.component;
  return (
    <>
      <Stack.Screen options={{ title: demo.title }} />
      <Component />
    </>
  );
}
