import { Stack, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useEffect, useMemo, useState } from 'react';
import { Platform, Pressable, SectionList, Settings, StyleSheet, Text, View } from 'react-native';

import { usePalette } from '@/components/kit';
import { allDemos, groups } from '@/demos';

export default function ModulesScreen() {
  const p = usePalette();
  const router = useRouter();
  const [query, setQuery] = useState('');

  // Launch with `-demo <id>` (e.g. kxbuild run … --args "-demo camera") to open a demo directly.
  useEffect(() => {
    const id = Platform.OS === 'ios' ? Settings.get('demo') : undefined;
    if (typeof id === 'string' && allDemos.some(d => d.id === id)) router.push({ pathname: '/[id]', params: { id } });
  }, [router]);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .map(g => ({ title: g.title, data: g.demos.filter(d => !q || `${d.title} ${d.module} ${d.summary}`.toLowerCase().includes(q)) }))
      .filter(s => s.data.length > 0);
  }, [query]);

  return (
    <>
      <Stack.Screen
        options={{
          headerSearchBarOptions: { placeholder: 'Search modules', onChangeText: e => setQuery(e.nativeEvent.text), hideWhenScrolling: false },
        }}
      />
      <SectionList
        style={{ backgroundColor: p.grouped }}
        contentInsetAdjustmentBehavior="automatic"
        sections={sections}
        keyExtractor={d => d.id}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={<Text style={[styles.intro, { color: p.textSecondary }]}>{allDemos.length} demos of Expo SDK modules, running natively.</Text>}
        ListEmptyComponent={<Text style={[styles.intro, { color: p.textSecondary, textAlign: 'center' }]}>No module matches “{query}”.</Text>}
        renderSectionHeader={({ section }) => <Text style={[styles.header, { color: p.textSecondary }]}>{section.title.toUpperCase()}</Text>}
        renderItem={({ item, index, section }) => (
          <Pressable
            onPress={() => router.push({ pathname: '/[id]', params: { id: item.id } })}
            style={({ pressed }) => [
              styles.row,
              { backgroundColor: pressed ? p.backgroundSelected : p.card },
              index === 0 && styles.first,
              index === section.data.length - 1 && styles.last,
            ]}>
            <View style={[styles.icon, { backgroundColor: item.color }]}>
              <SymbolView name={item.symbol} size={18} tintColor="#fff" />
            </View>
            <View style={[styles.body, index < section.data.length - 1 && { borderBottomColor: p.separator, borderBottomWidth: StyleSheet.hairlineWidth }]}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: p.text, fontSize: 17 }}>{item.title}</Text>
                <Text style={{ color: p.textSecondary, fontSize: 13, marginTop: 2 }} numberOfLines={1}>
                  {item.module}
                </Text>
              </View>
              <SymbolView name="chevron.right" size={13} tintColor={p.textSecondary} />
            </View>
          </Pressable>
        )}
      />
    </>
  );
}

const styles = StyleSheet.create({
  intro: { marginHorizontal: 32, marginTop: 4, fontSize: 13 },
  header: { fontSize: 13, marginTop: 24, marginBottom: 6, marginHorizontal: 32 },
  row: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, paddingLeft: 12 },
  first: { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
  last: { borderBottomLeftRadius: 12, borderBottomRightRadius: 12 },
  icon: { width: 30, height: 30, borderRadius: 7, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  body: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingRight: 14 },
});
