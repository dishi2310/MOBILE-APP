import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const metrics = [
  { value: '42', label: 'participating households', mark: 'H' },
  { value: '180 kg', label: 'sorted in the sample month', mark: 'S' },
  { value: '28', label: 'sample collections completed', mark: 'C' },
];

export default function CommunityImpactScreen() {
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}><ScrollView contentContainerStyle={styles.content}>
    <Link href="/(tabs)" style={styles.back}>‹  Home</Link><Text style={styles.eyebrow}>COMMUNITY PROGRESS</Text><Text accessibilityRole="header" style={styles.title}>Small steps, shared impact</Text><Text style={styles.subtitle}>A neighborhood view of how collection and sorting efforts can come together.</Text>
    <View style={styles.notice}><Text style={styles.noticeTitle}>Illustrative dashboard</Text><Text style={styles.noticeBody}>These made-up figures show how a future community dashboard could look. They are not Pune service data or measured environmental results.</Text></View>
    <Text style={styles.sectionTitle}>Sample monthly activity</Text>
    {metrics.map((item) => <View key={item.label} style={styles.metric}><View style={styles.mark}><Text style={styles.markText}>{item.mark}</Text></View><View style={styles.metricCopy}><Text style={styles.value}>{item.value}</Text><Text style={styles.label}>{item.label}</Text></View></View>)}
    <View style={styles.next}><Text style={styles.nextTitle}>What verified data could show</Text><Text style={styles.nextBody}>With consent and reliable collection records, a future version could track household participation, material recovered, and service coverage over time.</Text></View>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#F4F7F0' }, content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 14, paddingBottom: 36 }, back: { color: '#1F6B4B', fontSize: 13, fontWeight: '700', marginBottom: 24 }, eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.3 }, title: { color: '#173B2B', fontSize: 29, lineHeight: 36, fontWeight: '800', marginTop: 8 }, subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 }, notice: { backgroundColor: '#F8F0DF', borderRadius: 16, padding: 15, marginTop: 19 }, noticeTitle: { color: '#805814', fontSize: 12, fontWeight: '800' }, noticeBody: { color: '#6D5A3A', fontSize: 11, lineHeight: 17, marginTop: 4 }, sectionTitle: { color: '#173B2B', fontSize: 16, fontWeight: '800', marginTop: 24, marginBottom: 2 }, metric: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 17, marginTop: 10, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 }, mark: { width: 40, height: 40, borderRadius: 13, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' }, markText: { color: '#1F6B4B', fontSize: 13, fontWeight: '800' }, metricCopy: { flex: 1 }, value: { color: '#173B2B', fontSize: 18, fontWeight: '800' }, label: { color: '#53665A', fontSize: 11, marginTop: 3 }, next: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, marginTop: 16 }, nextTitle: { color: '#173B2B', fontSize: 12, fontWeight: '800' }, nextBody: { color: '#53665A', fontSize: 11, lineHeight: 17, marginTop: 5 } });
