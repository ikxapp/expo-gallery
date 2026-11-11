import * as Clipboard from 'expo-clipboard';
import * as Crypto from 'expo-crypto';
import { Directory, File, Paths } from 'expo-file-system';
import * as SecureStore from 'expo-secure-store';
import * as Sharing from 'expo-sharing';
import * as SQLite from 'expo-sqlite';
import * as WebBrowser from 'expo-web-browser';
import React, { useCallback, useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Body, Button, Info, Page, Row, Section, usePalette } from '@/components/kit';

function Field(props: React.ComponentProps<typeof TextInput>) {
  const p = usePalette();
  return <TextInput placeholderTextColor={p.textSecondary} {...props} style={[styles.field, { color: p.text, backgroundColor: p.backgroundElement }, props.style]} />;
}

export function ClipboardDemo() {
  const [text, setText] = useState('Copied from Expo Gallery');
  const [pasted, setPasted] = useState<string | null>(null);
  const [has, setHas] = useState<boolean | null>(null);
  return (
    <Page>
      <Section title="Copy" note="iOS shows a paste banner the first time an app reads the clipboard.">
        <Field value={text} onChangeText={setText} />
        <Row>
          <Button title="Copy" kind="filled" onPress={() => Clipboard.setStringAsync(text)} />
          <Button title="Has text?" onPress={async () => setHas(await Clipboard.hasStringAsync())} />
          <Button title="Paste" onPress={async () => setPasted(await Clipboard.getStringAsync())} />
        </Row>
      </Section>
      <Section title="Clipboard">
        <Info label="Contains text" value={has === null ? null : has ? 'yes' : 'no'} />
        <Info label="Pasted" value={pasted} />
      </Section>
    </Page>
  );
}

export function FileSystemDemo() {
  const p = usePalette();
  const dir = new Directory(Paths.document, 'gallery-notes');
  const [files, setFiles] = useState<File[]>([]);
  const [name, setName] = useState('note.txt');
  const [content, setContent] = useState('Written with the expo-file-system File API.');
  const [opened, setOpened] = useState<{ name: string; text: string } | null>(null);

  const refresh = useCallback(() => {
    if (!dir.exists) dir.create();
    setFiles(dir.list().filter((x): x is File => x instanceof File));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(refresh, [refresh]);

  const save = () => {
    const f = new File(dir, name.trim() || 'untitled.txt');
    if (!f.exists) f.create();
    f.write(content);
    refresh();
  };

  return (
    <Page>
      <Section title="Write a file" note={`Saved under ${dir.uri.replace(/^file:\/\//, '')}`}>
        <Field value={name} onChangeText={setName} autoCapitalize="none" placeholder="File name" />
        <Field value={content} onChangeText={setContent} multiline style={{ minHeight: 70, marginTop: 8 }} />
        <Row>
          <Button title="Save" kind="filled" onPress={save} />
        </Row>
      </Section>
      <Section title={`Files (${files.length})`}>
        {files.length === 0 ? <Body secondary>No files yet.</Body> : null}
        {files.map(f => (
          <View key={f.uri} style={[styles.fileRow, { borderBottomColor: p.separator }]}>
            <Pressable style={{ flex: 1 }} onPress={() => setOpened({ name: f.name, text: f.textSync() })}>
              <Text style={{ color: p.text, fontSize: 16 }}>{f.name}</Text>
              <Text style={{ color: p.textSecondary, fontSize: 12 }}>{f.size} bytes</Text>
            </Pressable>
            <Button title="Share" onPress={() => Sharing.shareAsync(f.uri)} />
            <Button
              title="Delete"
              kind="danger"
              onPress={() => {
                f.delete();
                refresh();
              }}
            />
          </View>
        ))}
      </Section>
      {opened ? (
        <Section title={opened.name}>
          <Body>{opened.text}</Body>
        </Section>
      ) : null}
      <Section title="Storage">
        <Info label="Free space" value={`${(Paths.availableDiskSpace / 1024 ** 3).toFixed(1)} GB`} />
        <Info label="Total space" value={`${(Paths.totalDiskSpace / 1024 ** 3).toFixed(1)} GB`} />
      </Section>
    </Page>
  );
}

type Todo = { id: number; title: string; done: number };

function openTodos() {
  const db = SQLite.openDatabaseSync('gallery.db');
  db.execSync('CREATE TABLE IF NOT EXISTS todos (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0);');
  return db;
}

export function SQLiteDemo() {
  const p = usePalette();
  const [db] = useState(openTodos);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState('');
  const load = useCallback(() => setTodos(db.getAllSync<Todo>('SELECT * FROM todos ORDER BY done, id DESC')), [db]);
  useEffect(load, [load]);

  const add = () => {
    if (!title.trim()) return;
    db.runSync('INSERT INTO todos (title) VALUES (?)', title.trim());
    setTitle('');
    load();
  };

  return (
    <Page>
      <Section title="Add a task" note="Stored in a SQLite database with expo-sqlite; tasks survive app restarts.">
        <Field value={title} onChangeText={setTitle} placeholder="What needs doing?" onSubmitEditing={add} returnKeyType="done" />
        <Row>
          <Button title="Add" kind="filled" onPress={add} />
          <Button
            title="Clear done"
            onPress={() => {
              db.runSync('DELETE FROM todos WHERE done = 1');
              load();
            }}
          />
        </Row>
      </Section>
      <Section title={`Tasks (${todos.filter(t => !t.done).length} open)`}>
        {todos.length === 0 ? <Body secondary>No tasks yet.</Body> : null}
        {todos.map(t => (
          <Pressable
            key={t.id}
            onPress={() => {
              db.runSync('UPDATE todos SET done = ? WHERE id = ?', t.done ? 0 : 1, t.id);
              load();
            }}
            style={[styles.todo, { borderBottomColor: p.separator }]}>
            <View style={[styles.check, { borderColor: p.accent, backgroundColor: t.done ? p.accent : 'transparent' }]}>
              {t.done ? <Text style={{ color: '#fff', fontWeight: '800' }}>✓</Text> : null}
            </View>
            <Text style={{ color: t.done ? p.textSecondary : p.text, fontSize: 16, textDecorationLine: t.done ? 'line-through' : 'none' }}>{t.title}</Text>
          </Pressable>
        ))}
      </Section>
      <Section title="Query">
        <Info label="SQLite version" value={db.getFirstSync<{ v: string }>('SELECT sqlite_version() AS v')?.v} />
      </Section>
    </Page>
  );
}

export function SecureStoreDemo() {
  const [key] = useState('gallery_token');
  const [value, setValue] = useState('s3cr3t-value');
  const [stored, setStored] = useState<string | null>(null);
  const [status, setStatus] = useState('—');
  return (
    <Page>
      <Section title="Keychain" note={`Values are encrypted in the iOS Keychain under the key "${key}". Status: ${status}`}>
        <Field value={value} onChangeText={setValue} autoCapitalize="none" />
        <Row>
          <Button title="Save" kind="filled" onPress={async () => { await SecureStore.setItemAsync(key, value); setStatus('saved'); }} />
          <Button title="Read" onPress={async () => { setStored(await SecureStore.getItemAsync(key)); setStatus('read'); }} />
          <Button title="Delete" kind="danger" onPress={async () => { await SecureStore.deleteItemAsync(key); setStored(null); setStatus('deleted'); }} />
        </Row>
        <Info label="Stored value" value={stored} />
      </Section>
    </Page>
  );
}

export function CryptoDemo() {
  const [input, setInput] = useState('hello expo');
  const [hashes, setHashes] = useState<Record<string, string>>({});
  const [uuid, setUuid] = useState(Crypto.randomUUID());
  const [bytes, setBytes] = useState('');

  useEffect(() => {
    const algs = [Crypto.CryptoDigestAlgorithm.MD5, Crypto.CryptoDigestAlgorithm.SHA1, Crypto.CryptoDigestAlgorithm.SHA256, Crypto.CryptoDigestAlgorithm.SHA512];
    Promise.all(algs.map(a => Crypto.digestStringAsync(a, input))).then(r => setHashes(Object.fromEntries(algs.map((a, i) => [a, r[i]]))));
  }, [input]);

  return (
    <Page>
      <Section title="Digest" note="Hashes update as you type.">
        <Field value={input} onChangeText={setInput} autoCapitalize="none" />
        {Object.entries(hashes).map(([alg, h]) => (
          <View key={alg} style={{ marginTop: 10 }}>
            <Body secondary>{alg}</Body>
            <Text selectable style={styles.mono} numberOfLines={2}>
              {h}
            </Text>
          </View>
        ))}
      </Section>
      <Section title="Random">
        <Body secondary>UUID v4</Body>
        <Text selectable style={styles.mono}>
          {uuid}
        </Text>
        <Body secondary>16 random bytes (hex)</Body>
        <Text selectable style={styles.mono}>
          {bytes || '—'}
        </Text>
        <Row>
          <Button title="New UUID" onPress={() => setUuid(Crypto.randomUUID())} />
          <Button title="Random bytes" onPress={() => setBytes(Array.from(Crypto.getRandomBytes(16), b => b.toString(16).padStart(2, '0')).join(''))} />
        </Row>
      </Section>
    </Page>
  );
}

export function WebBrowserDemo() {
  const [result, setResult] = useState('—');
  return (
    <Page>
      <Section title="In-app browser" note={`Result: ${result}. Opens SFSafariViewController, which shares cookies with Safari.`}>
        <Row>
          <Button title="Expo docs" kind="filled" onPress={async () => setResult((await WebBrowser.openBrowserAsync('https://docs.expo.dev')).type)} />
          <Button
            title="Styled"
            onPress={async () =>
              setResult(
                (
                  await WebBrowser.openBrowserAsync('https://reactnative.dev', {
                    controlsColor: '#208AEF',
                    toolbarColor: '#20232A',
                    dismissButtonStyle: 'close',
                    presentationStyle: WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET,
                  })
                ).type,
              )
            }
          />
        </Row>
      </Section>
      <Section title="Share a link">
        <Button
          title="Share"
          onPress={async () => {
            const f = new File(Paths.cache, 'expo-gallery.txt');
            if (!f.exists) f.create();
            f.write('Expo Gallery — Expo SDK modules on iPhone\nhttps://github.com/kxbuild/expo-gallery\n');
            if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(f.uri, { mimeType: 'text/plain', UTI: 'public.plain-text' });
          }}
        />
      </Section>
    </Page>
  );
}

const styles = StyleSheet.create({
  field: { borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16 },
  fileRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth },
  todo: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  check: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, marginRight: 12, alignItems: 'center', justifyContent: 'center' },
  mono: { fontFamily: 'Menlo', fontSize: 12, color: '#888', marginBottom: 6 },
});
