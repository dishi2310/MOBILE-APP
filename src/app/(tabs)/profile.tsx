import { useEffect, useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { defaultProfile, loadProfile, saveProfile } from '@/lib/wastewiseStorage';

const destinations = [
  { title: 'Activity points', description: 'See sample ways to take part', href: '/points' as const, mark: '★' },
  { title: 'Community rewards', description: 'Browse preview reward ideas', href: '/rewards' as const, mark: 'G' },
  { title: 'Community impact', description: 'View the illustrative dashboard', href: '/impact' as const, mark: '↗' },
  { title: 'Waste to energy', description: 'Learn about torrefaction and landfill gas', href: '/energy' as const, mark: 'E' },
];

export default function ProfileScreen() {
  const [name, setName] = useState(defaultProfile.name);
  const [community, setCommunity] = useState(defaultProfile.community);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    loadProfile().then((profile) => {
      if (active) {
        setName(profile.name);
        setCommunity(profile.community);
        setReady(true);
      }
    });
    return () => { active = false; };
  }, []);

  async function saveDetails() {
    if (!name.trim() || !community.trim()) {
      setMessage('Add your name and community before saving.');
      return;
    }
    const saved = await saveProfile({ name: name.trim(), community: community.trim() });
    setMessage(saved ? 'Profile saved on this device.' : 'Could not save your profile. Try again.');
  }

  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}><ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
    <Text style={styles.eyebrow}>YOUR SPACE</Text><Text accessibilityRole="header" style={styles.title}>Profile</Text><Text style={styles.subtitle}>Your community and WasteWise activity.</Text>
    <View style={styles.profileCard}><View style={styles.avatar}><Text style={styles.avatarText}>{name.trim().charAt(0).toUpperCase() || 'W'}</Text></View><View style={styles.profileCopy}><Text style={styles.name}>{name || 'Your name'}</Text><Text style={styles.location}>{community || 'Your community'} · Saved on this device</Text></View></View>
    <View style={styles.formCard}>
      <Text style={styles.label}>DISPLAY NAME</Text>
      <TextInput value={name} onChangeText={(value) => { setName(value); setMessage(''); }} placeholder="Your name" placeholderTextColor="#849188" accessibilityLabel="Display name" style={styles.input} editable={ready} returnKeyType="next" />
      <Text style={styles.label}>COMMUNITY</Text>
      <TextInput value={community} onChangeText={(value) => { setCommunity(value); setMessage(''); }} placeholder="City or neighborhood" placeholderTextColor="#849188" accessibilityLabel="Community" style={styles.input} editable={ready} returnKeyType="done" />
      <Pressable onPress={saveDetails} disabled={!ready} style={[styles.saveButton, !ready && styles.disabled]} accessibilityRole="button"><Text style={styles.saveText}>{ready ? 'Save profile' : 'Loading profile…'}</Text></Pressable>
      {!!message && <Text accessibilityLiveRegion="polite" style={styles.status}>{message}</Text>}
      <Text style={styles.localNote}>Your profile stays on this device. No account or cloud sync is connected.</Text>
    </View>
    <View style={styles.sectionRow}><Text style={styles.sectionTitle}>Your WasteWise</Text><Link href="/notifications" style={styles.settingsLink}>Notifications →</Link></View>
    {destinations.map((item) => <Link key={item.title} href={item.href} style={styles.destination} accessibilityRole="link"><View style={styles.destinationMark}><Text style={styles.destinationMarkText}>{item.mark}</Text></View><View style={styles.destinationCopy}><Text style={styles.destinationTitle}>{item.title}</Text><Text style={styles.destinationDescription}>{item.description}</Text></View><Text style={styles.arrow}>›</Text></Link>)}
    <Link href="/history" style={styles.history}>Collection history  →</Link>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F4F7F0' }, content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 22, paddingBottom: 36 },
  eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.3 }, title: { color: '#173B2B', fontSize: 30, fontWeight: '800', marginTop: 8 }, subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 },
  profileCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 18, padding: 15, marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 11 }, avatar: { width: 44, height: 44, borderRadius: 15, backgroundColor: '#1F6B4B', alignItems: 'center', justifyContent: 'center' }, avatarText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' }, profileCopy: { flex: 1 }, name: { color: '#173B2B', fontSize: 13, fontWeight: '800' }, location: { color: '#53665A', fontSize: 10, marginTop: 4 },
  formCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 18, padding: 15, marginTop: 12 }, label: { color: '#718176', fontSize: 9, fontWeight: '800', letterSpacing: 0.9, marginBottom: 7, marginTop: 5 }, input: { borderWidth: 1, borderColor: '#DCE4DA', borderRadius: 12, minHeight: 44, paddingHorizontal: 12, color: '#173B2B', fontSize: 12 }, saveButton: { minHeight: 44, borderRadius: 13, backgroundColor: '#1F6B4B', alignItems: 'center', justifyContent: 'center', marginTop: 13 }, disabled: { opacity: 0.55 }, saveText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' }, status: { color: '#1F6B4B', fontSize: 10, marginTop: 9 }, localNote: { color: '#718176', fontSize: 10, lineHeight: 15, marginTop: 9 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 25, marginBottom: 8 }, sectionTitle: { color: '#173B2B', fontSize: 16, fontWeight: '800' }, settingsLink: { color: '#1F6B4B', fontSize: 10, fontWeight: '800' }, destination: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 15, padding: 12, marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 11 }, destinationMark: { width: 35, height: 35, borderRadius: 12, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' }, destinationMarkText: { color: '#1F6B4B', fontSize: 13, fontWeight: '800' }, destinationCopy: { flex: 1 }, destinationTitle: { color: '#173B2B', fontSize: 12, fontWeight: '800' }, destinationDescription: { color: '#53665A', fontSize: 10, marginTop: 3 }, arrow: { color: '#1F6B4B', fontSize: 21 }, history: { color: '#1F6B4B', fontSize: 12, fontWeight: '800', paddingVertical: 16 },
});
