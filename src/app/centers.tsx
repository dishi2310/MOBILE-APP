import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const facilities = [
  {
    name: 'Sayma E-Waste Solutions',
    area: 'Urali Devachi, Tal. Haveli, Pune',
    address: 'Survey No. 323, Hissa No. 3, Plot No. B-27',
    phone: '9922763959',
  },
  {
    name: 'Green IT Recycling Center Pvt. Ltd.',
    area: 'Ranjangaon MIDC, Pune district',
    address: 'Plot No. D-222, MIDC Ranjangaon, Pune 412209',
    phone: '9822356062',
  },
];

export default function RecyclingCentersScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Link href="/(tabs)/recycle" style={styles.back}>‹  Sorting guide</Link>
        <Text style={styles.eyebrow}>LOCAL DIRECTORY</Text>
        <Text accessibilityRole="header" style={styles.title}>Recycling options in Pune</Text>
        <Text style={styles.subtitle}>MPCB-listed e-waste recyclers in Pune district.</Text>

        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Please contact before visiting</Text>
          <Text style={styles.noticeBody}>The MPCB source lists these as recyclers, not public drop-off points. Confirm current registration, accepted items, hours, and whether household drop-offs are accepted.</Text>
        </View>

        <Text style={styles.sectionTitle}>E-waste recyclers</Text>
        {facilities.map((facility) => (
          <View key={facility.name} style={styles.card}>
            <View style={styles.cardHeading}>
              <View style={styles.icon}><Text style={styles.iconText}>E</Text></View>
              <View style={styles.headingCopy}>
                <Text style={styles.name}>{facility.name}</Text>
                <Text style={styles.type}>MPCB listed · E-waste recycler</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <Text style={styles.fieldLabel}>AREA</Text>
            <Text style={styles.detail}>{facility.area}</Text>
            <Text style={styles.address}>{facility.address}</Text>
            <Text style={[styles.fieldLabel, styles.phoneLabel]}>CONTACT</Text>
            <Text selectable style={styles.phone}>{facility.phone}</Text>
          </View>
        ))}

        <View style={styles.sourceCard}>
          <Text style={styles.sourceTitle}>Directory source</Text>
          <Text style={styles.sourceBody}>Facility names, addresses, and contacts are transcribed from the MPCB authorized e-waste facility list dated March 2024. Recheck current details before arranging a handover.</Text>
          <Link href="https://www.mpcb.gov.in/en/waste-management/electronic-waste" style={styles.sourceLink}>Open Maharashtra Pollution Control Board page ↗</Link>
        </View>
        <Text style={styles.disclaimer}>Directory entries are informational. WasteWise is not affiliated with these facilities and cannot confirm current operating status.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#F4F7F0' },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 14, paddingBottom: 36 },
  back: { color: '#1F6B4B', fontSize: 13, fontWeight: '700', marginBottom: 24 },
  eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.4 },
  title: { color: '#173B2B', fontSize: 29, lineHeight: 36, fontWeight: '800', letterSpacing: -0.7, marginTop: 8 },
  subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 },
  notice: { backgroundColor: '#F8F0DF', borderRadius: 16, padding: 15, marginTop: 19 },
  noticeTitle: { color: '#805814', fontSize: 12, fontWeight: '800' },
  noticeBody: { color: '#6D5A3A', fontSize: 11, lineHeight: 17, marginTop: 4 },
  sectionTitle: { color: '#173B2B', fontSize: 16, fontWeight: '800', marginTop: 25, marginBottom: 2 },
  card: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 18, padding: 16, marginTop: 11 },
  cardHeading: { flexDirection: 'row', gap: 11, alignItems: 'center' },
  icon: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' },
  iconText: { color: '#1F6B4B', fontSize: 14, fontWeight: '800' },
  headingCopy: { flex: 1 },
  name: { color: '#173B2B', fontSize: 14, fontWeight: '800' },
  type: { color: '#53665A', fontSize: 10, marginTop: 4 },
  divider: { height: 1, backgroundColor: '#E8EDE6', marginVertical: 14 },
  fieldLabel: { color: '#718176', fontSize: 9, fontWeight: '800', letterSpacing: 0.9 },
  detail: { color: '#173B2B', fontSize: 12, fontWeight: '700', marginTop: 5 },
  address: { color: '#53665A', fontSize: 11, lineHeight: 17, marginTop: 3 },
  phoneLabel: { marginTop: 13 },
  phone: { color: '#1F6B4B', fontSize: 12, fontWeight: '800', marginTop: 5 },
  sourceCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 15, marginTop: 19 },
  sourceTitle: { color: '#173B2B', fontSize: 12, fontWeight: '800' },
  sourceBody: { color: '#53665A', fontSize: 11, lineHeight: 17, marginTop: 5 },
  sourceLink: { color: '#1F6B4B', fontSize: 11, lineHeight: 17, fontWeight: '800', marginTop: 10 },
  disclaimer: { color: '#718176', fontSize: 10, lineHeight: 15, marginTop: 13, paddingHorizontal: 2 },
});
