import { Stack } from 'expo-router';

export default function ModulesLayout() {
  return (
    <Stack screenOptions={{ headerLargeTitle: true, headerTransparent: true, headerBlurEffect: 'systemChromeMaterial', headerLargeTitleShadowVisible: false }}>
      <Stack.Screen name="index" options={{ title: 'Expo Gallery' }} />
      <Stack.Screen name="[id]" options={{ headerLargeTitle: false }} />
    </Stack>
  );
}
