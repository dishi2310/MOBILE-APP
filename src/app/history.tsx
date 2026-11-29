import { useCallback, useState } from 'react';
import { useFocusEffect, Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { loadCollectionRequests, type SavedCollectionRequest } from '@/lib/wastewiseStorage';

export default function CollectionHistoryScreen() {
  const [records, setRecords] = useState<SavedCollectionRequest[]>([]);
  const [loaded, setLoaded] = useState(false);

  useFocusEffect(useCallback(() => {
    let active = true;
    loadCollectionRequests().then((items) => {
      if (active) {
        setRecords(items);
        setLoaded(true);
      }
    });
    return () => { active = false; };
  }, []));

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Link href="/(tabs)/pickup" style={styles.back}>‹  Pickup</Link>
        <Text style={styles.eyebrow}>YOUR ACTIVITY</Text>
        <Text accessibilityRole="header" style={styles.title}>Collection history</Text>
        <Text style={styles.subtitle}>Demo pickup requests saved on this device.</Text>
        <View style={styles.notice}><Text style={styles.noticeTitle}>Local records only</Text><Text style={styles.noticeBody}>Requests here are stored on this device. They are not sent to a collector and do not confirm a real collection.</Text></View>

        {!loaded ? (
          <View style={styles.emptyCard}><Text style={styles.emptyTitle}>Loading your history…</Text></View>
        ) : records.length === 0 ? (
          <View style={styles.emptyCard}>
            <View style={styles.emptyMark}><Text style={styles.emptyMarkText}>↗</Text></View>
            <Text style={styles.emptyTitle}>No saved requests yet</Text>
            <Text style={styles.emptyBody}>Once you prepare a pickup schedule, it will appear here.</Text>
            <Link href="/(tabs)/pickup" style={styles.action}>Create a demo request →</Link>
          </View>
        ) : (
          <>
            <View style={styles.sectionHeading}><Text style={styles.sectionTitle}>Saved requests</Text><Text style={styles.count}>{records.length}</Text></View>
            {records.map((record) => <View key={record.id} style={styles.recordCard}>
              <View style={styles.streamMark}><Text style={styles.markText}>{record.wasteLabel.charAt(0)}</Text></View>
              <View style={styles.recordCopy}>
                <View style={styles.recordTitleRow}><Text style={styles.streamTitle}>{record.wasteLabel}</Text><Text style={styles.status}>DEMO</Text></View>
                <Text style={styles.recordDetail}>{new Date(record.createdAt).toLocaleDateString('en-IN')} · {record.bagCount} {record.bagCount === 1 ? 'bag' : 'bags'}</Text>
                <Text style={styles.recordDetail}>Requested: {record.pickupDay}, {record.timeSlot}</Text>
              </View>
            </View>)}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F4F7F0' }, content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 14, paddingBottom: 36 },
  back: { color: '#1F6B4B', fontSize: 13, fontWeight: '700', marginBottom: 24 }, eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.4 },
  title: { color: '#173B2B', fontSize: 30, lineHeight: 37, fontWeight: '800', letterSpacing: -0.6, marginTop: 8 }, subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 },
  notice: { backgroundColor: '#F8F0DF', borderRadius: 16, padding: 15, marginTop: 20 }, noticeTitle: { color: '#805814', fontSize: 12, fontWeight: '800' }, noticeBody: { color: '#6D5A3A', fontSize: 11, lineHeight: 17, marginTop: 4 },
  emptyCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 18, padding: 19, marginTop: 16, alignItems: 'flex-start' }, emptyMark: { width: 40, height: 40, borderRadius: 13, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' }, emptyMarkText: { color: '#1F6B4B', fontSize: 19, fontWeight: '800' }, emptyTitle: { color: '#173B2B', fontSize: 14, fontWeight: '800', marginTop: 12 }, emptyBody: { color: '#53665A', fontSize: 11, lineHeight: 17, marginTop: 5 }, action: { color: '#1F6B4B', fontSize: 12, fontWeight: '800', paddingTop: 14 },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, marginBottom: 4 }, sectionTitle: { color: '#173B2B', fontSize: 16, fontWeight: '800' }, count: { color: '#718176', fontSize: 11, fontWeight: '800' },
  recordCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 17, padding: 14, marginTop: 9, flexDirection: 'row', alignItems: 'center', gap: 12 }, streamMark: { width: 40, height: 40, borderRadius: 13, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' }, markText: { color: '#1F6B4B', fontSize: 14, fontWeight: '800' }, recordCopy: { flex: 1 }, recordTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }, streamTitle: { color: '#173B2B', fontSize: 13, fontWeight: '800' }, status: { color: '#805814', backgroundColor: '#F8F0DF', overflow: 'hidden', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4, fontSize: 9, fontWeight: '800' }, recordDetail: { color: '#53665A', fontSize: 10, marginTop: 5 },
});
