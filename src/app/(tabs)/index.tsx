import { Link, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { loadCollectionRequests, type SavedCollectionRequest } from '@/lib/wastewiseStorage';

const colors = {
  background: '#F4F7F0',
  ink: '#173B2B',
  muted: '#53665A',
  green: '#1F6B4B',
  paleGreen: '#E7EFE4',
  white: '#FFFFFF',
  border: '#E3E9E0',
};

export default function HomeScreen() {
  const [latestRequest, setLatestRequest] = useState<SavedCollectionRequest | null>(null);

  useFocusEffect(useCallback(() => {
    let active = true;
    loadCollectionRequests().then((requests) => {
      if (active) setLatestRequest(requests[0] ?? null);
    });
    return () => { active = false; };
  }, []));

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.brand}>
            <View style={styles.mark} accessibilityLabel="WasteWise mark">
              <Text style={styles.markText}>W</Text>
            </View>
            <View>
              <Text style={styles.brandName}>WasteWise</Text>
              <Text style={styles.brandCaption}>COMMUNITY WASTE</Text>
            </View>
          </View>
          <Link href="/profile" asChild>
            <Pressable style={styles.profileButton} accessibilityRole="button">
              <Text style={styles.profileButtonText}>Profile</Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>YOUR NEIGHBORHOOD</Text>
          <Text accessibilityRole="header" style={styles.title}>
            Waste, managed together.
          </Text>
          <Text style={styles.subtitle}>
            Request a collection, learn what to recycle, and keep useful
            materials in circulation.
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureEyebrow}>TAKE THE NEXT STEP</Text>
          <Text style={styles.featureTitle}>Ready to clear a bag?</Text>
          <Text style={styles.featureDescription}>
            Start a collection request for the waste your household has sorted.
          </Text>
          <Link href="/pickup" asChild>
            <Pressable
              style={styles.primaryButton}
              accessibilityRole="button"
            >
              <Text style={styles.primaryButtonText}>Request a pickup</Text>
              <Text style={styles.buttonArrow} accessibilityElementsHidden>
                →
              </Text>
            </Pressable>
          </Link>
        </View>

        <View style={styles.sectionHeader}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Your activity
          </Text>
          <Text style={styles.sectionHint}>A quick snapshot</Text>
        </View>
        <View style={styles.activityCard}>
          <View style={styles.activityIcon}>
            <Text style={styles.activityIconText}>↗</Text>
          </View>
          <View style={styles.activityCopy}>
            <Text style={styles.activityTitle}>
              {latestRequest ? `${latestRequest.wasteLabel} demo request saved` : 'No saved pickup requests'}
            </Text>
            <Text style={styles.activityDescription}>
              {latestRequest ? `${latestRequest.bagCount} ${latestRequest.bagCount === 1 ? 'bag' : 'bags'} · ${latestRequest.pickupDay}` : 'A request you prepare will appear here.'}
            </Text>
          </View>
          <Link href={latestRequest ? '/history' : '/pickup'} accessibilityLabel={latestRequest ? 'Open collection history' : 'Create a pickup request'}>
            <Text style={styles.textLink}>{latestRequest ? 'History' : 'Start'}</Text>
          </Link>
        </View>

        <View style={styles.sectionHeader}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>
            Make the most of it
          </Text>
        </View>
        <Link href="/recycle" asChild>
          <Pressable style={styles.recycleCard} accessibilityRole="button">
            <View style={styles.recycleCopy}>
              <Text style={styles.recycleEyebrow}>SORT WITH CONFIDENCE</Text>
              <Text style={styles.recycleTitle}>Not sure where it goes?</Text>
              <Text style={styles.recycleDescription}>
                Check the recycling guide before setting items out.
              </Text>
            </View>
            <View style={styles.recycleArrow}>
              <Text style={styles.recycleArrowText}>→</Text>
            </View>
          </Pressable>
        </Link>

        <Link href="/impact" asChild>
          <Pressable style={styles.impactCard} accessibilityRole="button">
            <Text style={styles.impactEyebrow}>COMMUNITY IMPACT</Text>
            <Text style={styles.impactTitle}>See how a neighborhood could track progress.</Text>
            <Text style={styles.impactDescription}>Open the illustrative dashboard and learn what verified data could show.</Text>
          </Pressable>
        </Link>

        <View style={styles.extraLinks}>
          <Link href="/report" asChild>
            <Pressable style={styles.extraLink} accessibilityRole="button">
              <Text style={styles.extraIcon}>!</Text>
              <View style={styles.extraCopy}>
                <Text style={styles.extraTitle}>Report a local issue</Text>
                <Text style={styles.extraDescription}>Full bin or dumped waste</Text>
              </View>
              <Text style={styles.extraArrow}>›</Text>
            </Pressable>
          </Link>
          <Link href="/energy" asChild>
            <Pressable style={styles.extraLink} accessibilityRole="button">
              <Text style={styles.extraIcon}>E</Text>
              <View style={styles.extraCopy}>
                <Text style={styles.extraTitle}>Waste to energy</Text>
                <Text style={styles.extraDescription}>Learn about recovery pathways</Text>
              </View>
              <Text style={styles.extraArrow}>›</Text>
            </Pressable>
          </Link>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 8,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  mark: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '800',
  },
  brandName: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '800',
  },
  brandCaption: {
    color: '#718176',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.1,
    marginTop: 3,
  },
  profileButton: {
    borderColor: colors.border,
    borderWidth: 1,
    backgroundColor: colors.white,
    borderRadius: 14,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  profileButtonText: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  intro: {
    marginBottom: 22,
  },
  eyebrow: {
    color: colors.green,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 9,
  },
  title: {
    color: colors.ink,
    fontSize: 31,
    lineHeight: 37,
    fontWeight: '800',
    letterSpacing: -0.8,
    maxWidth: 360,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 9,
    maxWidth: 390,
  },
  featureCard: {
    backgroundColor: colors.green,
    borderRadius: 24,
    padding: 22,
    marginBottom: 25,
  },
  featureEyebrow: {
    color: '#C8E5D1',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  featureTitle: {
    color: colors.white,
    fontSize: 23,
    lineHeight: 29,
    fontWeight: '800',
    marginTop: 12,
  },
  featureDescription: {
    color: '#E0EEE5',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 7,
    maxWidth: 370,
  },
  primaryButton: {
    minHeight: 48,
    backgroundColor: colors.white,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 19,
  },
  primaryButtonText: {
    color: colors.green,
    fontSize: 14,
    fontWeight: '800',
  },
  buttonArrow: {
    color: colors.green,
    fontSize: 18,
    fontWeight: '700',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '800',
  },
  sectionHint: {
    color: '#718176',
    fontSize: 12,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 19,
    padding: 15,
    marginBottom: 25,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: colors.paleGreen,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityIconText: {
    color: colors.green,
    fontSize: 21,
    fontWeight: '700',
  },
  activityCopy: {
    flex: 1,
  },
  activityTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  activityDescription: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },
  textLink: {
    color: colors.green,
    fontSize: 12,
    fontWeight: '800',
    paddingVertical: 8,
    paddingLeft: 6,
  },
  recycleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.paleGreen,
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
  },
  recycleCopy: {
    flex: 1,
    paddingRight: 12,
  },
  recycleEyebrow: {
    color: colors.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  recycleTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 8,
  },
  recycleDescription: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  recycleArrow: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recycleArrowText: {
    color: colors.green,
    fontSize: 18,
    fontWeight: '700',
  },
  impactCard: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 20,
    padding: 18,
  },
  extraLinks: {
    gap: 9,
    marginTop: 11,
  },
  extraLink: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  extraIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    overflow: 'hidden',
    textAlign: 'center',
    textAlignVertical: 'center',
    backgroundColor: colors.paleGreen,
    color: colors.green,
    fontSize: 13,
    fontWeight: '800',
  },
  extraCopy: { flex: 1 },
  extraTitle: { color: colors.ink, fontSize: 12, fontWeight: '800' },
  extraDescription: { color: colors.muted, fontSize: 10, marginTop: 3 },
  extraArrow: { color: colors.green, fontSize: 21 },
  impactEyebrow: {
    color: colors.green,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  impactTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 8,
  },
  impactDescription: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
});
