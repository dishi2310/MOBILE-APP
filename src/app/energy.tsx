import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const steps = [
  { mark: '1', title: 'Sort and recover first', body: 'Reusable and recyclable materials should be recovered where practical. Energy recovery is for suitable residual waste, not a replacement for reducing waste.' },
  { mark: '2', title: 'Prepare selected residuals', body: 'Torrefaction heats a prepared, relatively dry waste-derived feedstock in a low-oxygen environment. The resulting solid can be densified into pellets for easier handling; real performance depends on what the feedstock contains and how it is processed.' },
  { mark: '3', title: 'Capture landfill gas', body: 'Organic waste breaking down in a landfill can produce methane-rich landfill gas. Wells and pipes can collect it; the gas is then treated and either used for energy or flared.' },
];

export default function EnergyScreen() {
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}><ScrollView contentContainerStyle={styles.content}>
    <Link href="/(tabs)/recycle" style={styles.back}>‹  Recycling guide</Link><Text style={styles.eyebrow}>FROM WASTE TO ENERGY</Text><Text accessibilityRole="header" style={styles.title}>A resource, with care</Text><Text style={styles.subtitle}>A short introduction to two pathways in the project brief: torrefied waste fuel and landfill gas.</Text>
    <View style={styles.notice}><Text style={styles.noticeTitle}>Educational overview</Text><Text style={styles.noticeBody}>WasteWise does not operate a treatment plant or verify any local energy recovery project.</Text></View>
    {steps.map((step) => <View key={step.title} style={styles.step}><View style={styles.mark}><Text style={styles.markText}>{step.mark}</Text></View><View style={styles.stepCopy}><Text style={styles.stepTitle}>{step.title}</Text><Text style={styles.body}>{step.body}</Text></View></View>)}
    <View style={styles.note}><Text style={styles.noteTitle}>Good waste management comes first</Text><Text style={styles.body}>Keep organics, recyclables, hazardous items, and residual waste on appropriate routes. Conversion choices need suitable material, pollution controls, and local approvals.</Text></View>
    <Text style={styles.sourceHeading}>Learn more</Text>
    <Link href="https://www.epa.gov/lmop/basic-information-about-landfill-gas" style={styles.source}>U.S. EPA · Landfill gas basics ↗</Link>
    <Link href="https://onlinelibrary.wiley.com/doi/10.1155/2024/4311062" style={styles.source}>Review article · MSW torrefaction and feedstock variation ↗</Link>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#F4F7F0' }, content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 14, paddingBottom: 36 }, back: { color: '#1F6B4B', fontSize: 13, fontWeight: '700', marginBottom: 24 }, eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.3 }, title: { color: '#173B2B', fontSize: 30, fontWeight: '800', marginTop: 8 }, subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 }, notice: { backgroundColor: '#E7EFE4', borderRadius: 16, padding: 15, marginTop: 19 }, noticeTitle: { color: '#1F6B4B', fontSize: 12, fontWeight: '800' }, noticeBody: { color: '#53665A', fontSize: 11, lineHeight: 17, marginTop: 4 }, step: { flexDirection: 'row', gap: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E9E0', borderRadius: 17, padding: 14, marginTop: 11 }, mark: { width: 32, height: 32, borderRadius: 11, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' }, markText: { color: '#1F6B4B', fontSize: 12, fontWeight: '800' }, stepCopy: { flex: 1 }, stepTitle: { color: '#173B2B', fontSize: 13, fontWeight: '800', marginBottom: 5 }, body: { color: '#53665A', fontSize: 11, lineHeight: 17 }, note: { backgroundColor: '#F8F0DF', borderRadius: 16, padding: 15, marginTop: 15 }, noteTitle: { color: '#805814', fontSize: 12, fontWeight: '800', marginBottom: 5 }, sourceHeading: { color: '#173B2B', fontSize: 14, fontWeight: '800', marginTop: 21, marginBottom: 8 }, source: { color: '#1F6B4B', fontSize: 11, lineHeight: 17, fontWeight: '700', paddingVertical: 7 } });
