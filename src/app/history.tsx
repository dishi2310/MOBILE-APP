import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const sampleRecords = [
  { date: '18 November 2026', stream: 'Dry waste', amount: '2 bags', status: 'Collected', mark: 'D', tint: '#EAF0F8', color: '#426B9A' },
  { date: '11 November 2026', stream: 'Wet waste', amount: '1 bag', status: 'Collected', mark: 'W', tint: '#E8F2E8', color: '#2F7953' },
  { date: '04 November 2026', stream: 'Dry waste', amount: '3 bags', status: 'Collected', mark: 'D', tint: '#EAF0F8', color: '#426B9A' },
];

export default function CollectionHistoryScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Link href="/(tabs)/pickup" style={styles.back}>‹  Pickup</Link>
        <Text style={styles.eyebrow}>YOUR ACTIVITY</Text>
        <Text accessibilityRole="header" style={styles.title}>Collection history</Text>
        <Text style={styles.subtitle}>A simple record of household collections, all in one place.</Text>

        <View style={styles.sampleBanner}>
          <Text style={styles.sampleTitle}>Sample history</Text>
          <Text style={styles.sampleBody}>These example entries demonstrate the screen. WasteWise does not yet save real requests or collection records.</Text>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Recent collections</Text>
          <Text style={styles.count}>3 EXAMPLES</Text>
        </View>
        {sampleRecords.map((record) => (
          <View key={record.date} style={styles.recordCard}>
            <View style={[styles.streamMark, { backgroundColor: record.tint }]}>
              <Text style={[styles.markText, { color: record.color }]}>{record.mark}</Text>
            </View>
            <View style={styles.recordCopy}>
              <View style={styles.recordTitleRow}>
                <Text style={styles.streamTitle}>{record.stream}</Text>
                <Text style={styles.status}>{record.status}</Text>
              </View>
              <Text style={styles.recordDetail}>{record.date} · {record.amount}</Text>
            </View>
          </View>
        ))}

        <View style={styles.footerNote}>
          <Text style={styles.footerTitle}>History will grow with the app</Text>
          <Text style={styles.footerBody}>Local saving and real collection updates are planned for a later project step.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F4F7F0' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 14, paddingBottom: 36 },
  back: { color: '#1F6B4B', fontSize: 13, fontWeight: '700', marginBottom: 24 },
  eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.4 },
  title: { color: '#173B2B', fontSize: 30, lineHeight: 37, fontWeight: '800', letterSpacing: -0.6, marginTop: 8 },
  subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 },
  sampleBanner: { backgroundColor: '#F8F0DF', borderRadius: 16, padding: 15, marginTop: 20 },
  sampleTitle: { color: '#805814', fontSize: 12, fontWeight: '800' },
  sampleBody: { color: '#6D5A3A', fontSize: 11, lineHeight: 17, marginTop: 4 },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 25, marginBottom: 10 },
  sectionTitle: { color: '#173B2B', fontSize: 16, fontWeight: '800' },
  count: { color: '#718176', fontSize: 9, fontWeight: '800', letterSpacing: 0.8 },
  recordCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 17, padding: 14, marginTop: 9, flexDirection: 'row', alignItems: 'center', gap: 12 },
  streamMark: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  markText: { fontSize: 14, fontWeight: '800' },
  recordCopy: { flex: 1 },
  recordTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  streamTitle: { color: '#173B2B', fontSize: 13, fontWeight: '800' },
  status: { color: '#2F7953', backgroundColor: '#E8F2E8', overflow: 'hidden', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4, fontSize: 9, fontWeight: '800' },
  recordDetail: { color: '#53665A', fontSize: 11, marginTop: 6 },
  footerNote: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, marginTop: 18 },
  footerTitle: { color: '#173B2B', fontSize: 12, fontWeight: '800' },
  footerBody: { color: '#53665A', fontSize: 11, lineHeight: 17, marginTop: 4 },
});
