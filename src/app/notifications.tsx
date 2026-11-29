import { useEffect, useState } from 'react';
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { defaultNotificationPreferences, loadNotificationPreferences, saveNotificationPreferences, type NotificationPreferences } from '@/lib/wastewiseStorage';

const options: { key: keyof NotificationPreferences; title: string; description: string }[] = [
  { key: 'pickupReminders', title: 'Pickup reminders', description: 'A preference for reminders about a planned pickup.' },
  { key: 'collectionUpdates', title: 'Collection updates', description: 'A preference for changes to collection status.' },
  { key: 'recyclingTips', title: 'Recycling tips', description: 'Occasional sorting and reuse suggestions.' },
];

export default function NotificationsScreen() {
  const [preferences, setPreferences] = useState(defaultNotificationPreferences);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    loadNotificationPreferences().then((loaded) => {
      if (active) {
        setPreferences(loaded);
        setReady(true);
      }
    });
    return () => { active = false; };
  }, []);

  async function updatePreference(key: keyof NotificationPreferences, value: boolean) {
    const updated = { ...preferences, [key]: value };
    setPreferences(updated);
    setMessage('');
    const saved = await saveNotificationPreferences(updated);
    setMessage(saved ? 'Preference saved on this device.' : 'Could not save this preference.');
  }

  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}><ScrollView contentContainerStyle={styles.content}>
    <Link href="/(tabs)/profile" style={styles.back}>‹  Profile</Link>
    <Text style={styles.eyebrow}>PREFERENCES</Text><Text accessibilityRole="header" style={styles.title}>Notifications</Text>
    <Text style={styles.subtitle}>Choose the kinds of updates you would like to receive.</Text>
    <View style={styles.notice}><Text style={styles.noticeTitle}>Saved locally</Text><Text style={styles.noticeBody}>These switches save your preferences on this device. Push notifications are not connected yet.</Text></View>
    <View style={styles.card}>
      {options.map((option, index) => <View key={option.key} style={[styles.row, index > 0 && styles.rowBorder]}>
        <View style={styles.copy}><Text style={styles.optionTitle}>{option.title}</Text><Text style={styles.optionDescription}>{option.description}</Text></View>
        <Switch value={preferences[option.key]} onValueChange={(value) => updatePreference(option.key, value)} disabled={!ready} accessibilityLabel={option.title} accessibilityHint={option.description} trackColor={{ false: '#D6DED5', true: '#8DB69B' }} thumbColor={preferences[option.key] ? '#1F6B4B' : '#FFFFFF'} />
      </View>)}
    </View>
    <Text accessibilityLiveRegion="polite" style={styles.status}>{ready ? (message || 'Preferences are ready.') : 'Loading preferences…'}</Text>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#F4F7F0' }, content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 14, paddingBottom: 36 }, back: { color: '#1F6B4B', fontSize: 13, fontWeight: '700', marginBottom: 24 }, eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.3 }, title: { color: '#173B2B', fontSize: 30, fontWeight: '800', marginTop: 8 }, subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 }, notice: { backgroundColor: '#F8F0DF', borderRadius: 16, padding: 15, marginTop: 19 }, noticeTitle: { color: '#805814', fontSize: 12, fontWeight: '800' }, noticeBody: { color: '#6D5A3A', fontSize: 11, lineHeight: 17, marginTop: 4 }, card: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 18, paddingHorizontal: 15, marginTop: 16 }, row: { minHeight: 76, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 }, rowBorder: { borderTopWidth: 1, borderTopColor: '#E8EDE6' }, copy: { flex: 1 }, optionTitle: { color: '#173B2B', fontSize: 12, fontWeight: '800' }, optionDescription: { color: '#53665A', fontSize: 10, lineHeight: 15, marginTop: 4 }, status: { color: '#718176', fontSize: 10, marginTop: 11 } });
