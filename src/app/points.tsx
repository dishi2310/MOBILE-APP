import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const activity = [
  { title: 'Sorted dry waste', date: 'Example activity', points: '+20' },
  { title: 'Prepared a pickup request', date: 'Example activity', points: '+10' },
  { title: 'Shared a recycling tip', date: 'Example activity', points: '+5' },
];

export default function PointsScreen() {
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}><ScrollView contentContainerStyle={styles.content}>
    <Link href="/(tabs)/profile" style={styles.back}>‹  Profile</Link>
    <Text style={styles.eyebrow}>COMMUNITY PARTICIPATION</Text><Text accessibilityRole="header" style={styles.title}>Activity points</Text>
    <Text style={styles.subtitle}>A sample view of how everyday waste-wise actions could be recognized.</Text>
    <View style={styles.balance}><Text style={styles.balanceLabel}>DEMO BALANCE</Text><Text style={styles.balanceValue}>125 <Text style={styles.pts}>pts</Text></Text><Text style={styles.balanceHint}>Example total · no points have been earned or stored</Text></View>
    <View style={styles.heading}><Text style={styles.sectionTitle}>Ways to take part</Text></View>
    {activity.map((item) => <View key={item.title} style={styles.row}><View style={styles.dot}><Text style={styles.dotText}>✓</Text></View><View style={styles.rowCopy}><Text style={styles.itemTitle}>{item.title}</Text><Text style={styles.itemDate}>{item.date}</Text></View><Text style={styles.points}>{item.points}</Text></View>)}
    <View style={styles.note}><Text style={styles.noteText}>Points are illustrative. WasteWise has no connected activity tracking or rewards partner yet.</Text></View>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#F4F7F0' }, content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 14, paddingBottom: 36 }, back: { color: '#1F6B4B', fontSize: 13, fontWeight: '700', marginBottom: 24 }, eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.3 }, title: { color: '#173B2B', fontSize: 30, fontWeight: '800', marginTop: 8 }, subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 }, balance: { backgroundColor: '#1F6B4B', borderRadius: 22, padding: 21, marginTop: 21 }, balanceLabel: { color: '#D0E9D7', fontSize: 9, fontWeight: '800', letterSpacing: 1.1 }, balanceValue: { color: '#FFFFFF', fontSize: 39, fontWeight: '800', marginTop: 9 }, pts: { fontSize: 15, fontWeight: '700' }, balanceHint: { color: '#E0EEE5', fontSize: 10, marginTop: 3 }, heading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 25, marginBottom: 8 }, sectionTitle: { color: '#173B2B', fontSize: 16, fontWeight: '800' }, row: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 15, marginTop: 8, padding: 13, flexDirection: 'row', alignItems: 'center', gap: 11 }, dot: { width: 34, height: 34, borderRadius: 12, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' }, dotText: { color: '#1F6B4B', fontWeight: '800' }, rowCopy: { flex: 1 }, itemTitle: { color: '#173B2B', fontSize: 12, fontWeight: '800' }, itemDate: { color: '#718176', fontSize: 10, marginTop: 4 }, points: { color: '#1F6B4B', fontSize: 13, fontWeight: '800' }, note: { backgroundColor: '#F8F0DF', padding: 13, borderRadius: 14, marginTop: 15 }, noteText: { color: '#6D5A3A', fontSize: 11, lineHeight: 16 } });
