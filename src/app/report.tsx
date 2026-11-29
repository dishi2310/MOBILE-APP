import { useState } from 'react';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { saveIssueReport } from '@/lib/wastewiseStorage';

const reportTypes = ['Full community bin', 'Illegal dumping'] as const;

export default function ReportScreen() {
  const [type, setType] = useState<(typeof reportTypes)[number]>(reportTypes[0]);
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function submitDemo() {
    if (location.trim().length === 0) {
      setError('Add a location to prepare the report.');
      return;
    }
    setSaving(true);
    const saved = await saveIssueReport({
      id: `${Date.now()}`,
      type,
      location: location.trim(),
      details: details.trim(),
      createdAt: new Date().toISOString(),
    });
    setSaving(false);
    if (!saved) {
      setError('The report could not be saved on this device. Please try again.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Link href="/(tabs)" style={styles.back}>‹  Home</Link>
        <Text style={styles.eyebrow}>NEIGHBORHOOD REPORT</Text>
        <Text accessibilityRole="header" style={styles.title}>{submitted ? 'Report prepared' : 'Help flag a local issue'}</Text>
        <Text style={styles.subtitle}>{submitted ? 'Your example report is shown below.' : 'Tell your community team about a full bin or dumped waste.'}</Text>

        {submitted ? (
          <View style={styles.confirmCard}>
            <Text style={styles.confirmIcon}>✓</Text>
            <Text style={styles.confirmTitle}>Demo report ready</Text>
            <Text style={styles.confirmText}>{type} · {location.trim()}</Text>
            {details.trim().length > 0 && <Text style={styles.confirmText}>{details.trim()}</Text>}
            <View style={styles.demoNote}><Text style={styles.demoNoteText}>This report has not been sent to a municipality or collection service.</Text></View>
            <Pressable onPress={() => { setSubmitted(false); setLocation(''); setDetails(''); setError(''); }} style={styles.secondaryButton} accessibilityRole="button"><Text style={styles.secondaryText}>Prepare another report</Text></Pressable>
          </View>
        ) : (
          <View style={styles.formCard}>
            <Text style={styles.label}>WHAT ARE YOU REPORTING?</Text>
            <View style={styles.typeList}>
              {reportTypes.map((item) => {
                const selected = type === item;
                return <Pressable key={item} onPress={() => setType(item)} accessibilityRole="button" accessibilityState={{ selected }} style={[styles.typeOption, selected && styles.typeSelected]}><Text style={[styles.typeText, selected && styles.typeTextSelected]}>{item}</Text></Pressable>;
              })}
            </View>
            <Text style={styles.label}>LOCATION</Text>
            <TextInput value={location} onChangeText={(value) => { setLocation(value); setError(''); }} placeholder="Area, landmark, or street" placeholderTextColor="#849188" style={styles.input} returnKeyType="next" accessibilityLabel="Report location" />
            <Text style={styles.label}>DETAILS (OPTIONAL)</Text>
            <TextInput value={details} onChangeText={setDetails} placeholder="Add a short description" placeholderTextColor="#849188" style={[styles.input, styles.multiline]} multiline textAlignVertical="top" accessibilityLabel="Optional report details" />
            {!!error && <Text accessibilityRole="alert" style={styles.errorText}>{error}</Text>}
            <Pressable onPress={submitDemo} disabled={saving} style={[styles.primaryButton, saving && styles.disabledButton]} accessibilityRole="button" accessibilityState={{ busy: saving }}><Text style={styles.primaryText}>{saving ? 'Saving…' : 'Save demo report'}</Text><Text style={styles.arrow}>→</Text></Pressable>
            <Text style={styles.helper}>The report is saved on this device. It is not sent to a municipality or collection service.</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F4F7F0' }, content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 14, paddingBottom: 36 },
  back: { color: '#1F6B4B', fontSize: 13, fontWeight: '700', marginBottom: 24 }, eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.4 },
  title: { color: '#173B2B', fontSize: 29, lineHeight: 36, fontWeight: '800', marginTop: 8 }, subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 },
  formCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 19, padding: 17, marginTop: 20 }, label: { color: '#718176', fontSize: 9, fontWeight: '800', letterSpacing: 0.9, marginTop: 15, marginBottom: 8 },
  typeList: { gap: 8 }, typeOption: { borderColor: '#E3E9E0', borderWidth: 1, borderRadius: 13, paddingHorizontal: 13, paddingVertical: 12 }, typeSelected: { borderColor: '#1F6B4B', backgroundColor: '#E7EFE4' }, typeText: { color: '#53665A', fontSize: 12, fontWeight: '700' }, typeTextSelected: { color: '#1F6B4B' },
  input: { borderWidth: 1, borderColor: '#DCE4DA', borderRadius: 12, backgroundColor: '#FFFFFF', minHeight: 46, paddingHorizontal: 12, color: '#173B2B', fontSize: 13 }, multiline: { minHeight: 92, paddingTop: 12 },
  primaryButton: { minHeight: 48, backgroundColor: '#1F6B4B', borderRadius: 14, marginTop: 18, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, disabledButton: { backgroundColor: '#A8B6AA' }, primaryText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' }, arrow: { color: '#FFFFFF', fontSize: 18 }, helper: { color: '#718176', fontSize: 10, lineHeight: 15, marginTop: 10 }, errorText: { color: '#A33C36', fontSize: 11, lineHeight: 16, marginTop: 8 },
  confirmCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 19, padding: 18, marginTop: 20 }, confirmIcon: { color: '#1F6B4B', backgroundColor: '#E7EFE4', width: 42, height: 42, borderRadius: 15, textAlign: 'center', textAlignVertical: 'center', fontSize: 20, fontWeight: '800', overflow: 'hidden' }, confirmTitle: { color: '#173B2B', fontSize: 17, fontWeight: '800', marginTop: 13 }, confirmText: { color: '#53665A', fontSize: 12, lineHeight: 18, marginTop: 7 }, demoNote: { backgroundColor: '#F8F0DF', borderRadius: 12, padding: 12, marginTop: 14 }, demoNoteText: { color: '#6D5A3A', fontSize: 11, lineHeight: 16 }, secondaryButton: { minHeight: 46, alignItems: 'center', justifyContent: 'center', marginTop: 12 }, secondaryText: { color: '#1F6B4B', fontSize: 12, fontWeight: '800' },
});
