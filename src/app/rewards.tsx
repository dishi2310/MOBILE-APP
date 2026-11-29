import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const rewards = [
  { title: 'Reusable produce bag', cost: '100 points', description: 'A sample reward for choosing reusable shopping bags.', mark: '01' },
  { title: 'Community garden visit', cost: '250 points', description: 'An example local experience, pending a real community partner.', mark: '02' },
  { title: 'Home composting guide', cost: 'Free', description: 'Learn the basics of keeping suitable food scraps out of mixed waste.', mark: '03' },
];

export default function RewardsScreen() {
  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}><ScrollView contentContainerStyle={styles.content}>
    <Link href="/(tabs)/profile" style={styles.back}>‹  Profile</Link><Text style={styles.eyebrow}>THANKS FOR TAKING PART</Text><Text accessibilityRole="header" style={styles.title}>Community rewards</Text><Text style={styles.subtitle}>Ideas for recognizing small actions that add up across a neighborhood.</Text>
    <View style={styles.banner}><Text style={styles.bannerTitle}>Preview rewards</Text><Text style={styles.bannerBody}>These are sample ideas. There is no redemption, points balance, or reward partner connected yet.</Text></View>
    {rewards.map((reward) => <View key={reward.title} style={styles.card}><View style={styles.top}><View style={styles.mark}><Text style={styles.markText}>{reward.mark}</Text></View><Text style={styles.cost}>{reward.cost}</Text></View><Text style={styles.rewardTitle}>{reward.title}</Text><Text style={styles.description}>{reward.description}</Text><View style={styles.comingSoon}><Text style={styles.comingSoonText}>PREVIEW</Text></View></View>)}
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({ screen: { flex: 1, backgroundColor: '#F4F7F0' }, content: { width: '100%', maxWidth: 560, alignSelf: 'center', paddingHorizontal: 22, paddingTop: 14, paddingBottom: 36 }, back: { color: '#1F6B4B', fontSize: 13, fontWeight: '700', marginBottom: 24 }, eyebrow: { color: '#1F6B4B', fontSize: 11, fontWeight: '800', letterSpacing: 1.3 }, title: { color: '#173B2B', fontSize: 30, fontWeight: '800', marginTop: 8 }, subtitle: { color: '#53665A', fontSize: 13, lineHeight: 20, marginTop: 7 }, banner: { backgroundColor: '#F8F0DF', padding: 15, borderRadius: 16, marginTop: 20 }, bannerTitle: { color: '#805814', fontSize: 12, fontWeight: '800' }, bannerBody: { color: '#6D5A3A', fontSize: 11, lineHeight: 17, marginTop: 4 }, card: { backgroundColor: '#FFFFFF', borderColor: '#E3E9E0', borderWidth: 1, borderRadius: 18, padding: 16, marginTop: 12 }, top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, mark: { width: 40, height: 40, borderRadius: 14, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' }, markText: { color: '#1F6B4B', fontSize: 12, fontWeight: '800' }, cost: { color: '#1F6B4B', fontSize: 10, fontWeight: '800', backgroundColor: '#E7EFE4', paddingHorizontal: 10, paddingVertical: 6, overflow: 'hidden', borderRadius: 12 }, rewardTitle: { color: '#173B2B', fontSize: 15, fontWeight: '800', marginTop: 13 }, description: { color: '#53665A', fontSize: 11, lineHeight: 17, marginTop: 5 }, comingSoon: { borderTopColor: '#E8EDE6', borderTopWidth: 1, marginTop: 13, paddingTop: 10 }, comingSoonText: { color: '#718176', fontSize: 8, fontWeight: '800', letterSpacing: 1 } });
