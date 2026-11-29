import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const destinations = [
  { title: 'Activity points', description: 'See sample ways to take part', href: '/points' as const, mark: '★' },
  { title: 'Community rewards', description: 'Browse preview reward ideas', href: '/rewards', mark: 'G' },
  { title: 'Community impact', description: 'View the illustrative dashboard', href: '/impact', mark: '↗' },
  { title: 'Waste to energy', description: 'Learn about torrefaction and landfill gas', href: '/energy', mark: 'E' },
];

export default function ProfileScreen() {
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}><ScrollView contentContainerStyle={styles.content}>
    <Text style={styles.eyebrow}>YOUR SPACE</Text><Text accessibilityRole="header" style={styles.title}>Profile</Text><Text style={styles.subtitle}>Your community and WasteWise activity.</Text>
    <View style={styles.profileCard}><View style={styles.avatar}><Text style={styles.avatarText}>W</Text></View><View style={styles.profileCopy}><Text style={styles.name}>WasteWise member</Text><Text style={styles.location}>Pune community · Demo profile</Text></View><Text style={styles.badge}>SAMPLE</Text></View>
    <View style={styles.note}><Text style={styles.noteText}>This is a local preview. No account has been created, and these details are not saved yet.</Text></View>
    <Text style={styles.sectionTitle}>Your WasteWise</Text>
    {destinations.map((item) => <Link key={item.title} href={item.href} style={styles.destination}><View style={styles.destinationMark}><Text style={styles.destinationMarkText}>{item.mark}</Text></View><View style={styles.destinationCopy}><Text style={styles.destinationTitle}>{item.title}</Text><Text style={styles.destinationDescription}>{item.description}</Text></View><Text style={styles.arrow}>›</Text></Link>)}
    <Link href="/history" style={styles.history}>Collection history  <Text style={styles.historyArrow}>→</Text></Link>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#F4F7F0' }, content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 22, paddingBottom: 36 }, eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.3 }, title: { color: '#173B2B', fontSize: 30, fontWeight: '800', marginTop: 8 }, subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 }, profileCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 18, padding: 15, marginTop: 20, flexDirection: 'row', alignItems: 'center', gap: 11 }, avatar: { width: 44, height: 44, borderRadius: 15, backgroundColor: '#1F6B4B', alignItems: 'center', justifyContent: 'center' }, avatarText: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' }, profileCopy: { flex: 1 }, name: { color: '#173B2B', fontSize: 13, fontWeight: '800' }, location: { color: '#53665A', fontSize: 10, marginTop: 4 }, badge: { color: '#718176', backgroundColor: '#F1F4F0', overflow: 'hidden', borderRadius: 9, paddingHorizontal: 7, paddingVertical: 5, fontSize: 8, fontWeight: '800' }, note: { backgroundColor: '#F8F0DF', borderRadius: 14, padding: 12, marginTop: 12 }, noteText: { color: '#6D5A3A', fontSize: 10, lineHeight: 15 }, sectionTitle: { color: '#173B2B', fontSize: 16, fontWeight: '800', marginTop: 25, marginBottom: 8 }, destination: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 15, padding: 12, marginTop: 8, flexDirection: 'row', alignItems: 'center', gap: 11 }, destinationMark: { width: 35, height: 35, borderRadius: 12, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' }, destinationMarkText: { color: '#1F6B4B', fontSize: 13, fontWeight: '800' }, destinationCopy: { flex: 1 }, destinationTitle: { color: '#173B2B', fontSize: 12, fontWeight: '800' }, destinationDescription: { color: '#53665A', fontSize: 10, marginTop: 3 }, arrow: { color: '#1F6B4B', fontSize: 21 }, history: { color: '#1F6B4B', fontSize: 12, fontWeight: '800', paddingVertical: 16 }, historyArrow: { fontSize: 15 } });
