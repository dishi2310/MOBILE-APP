import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';

type PickupStatusTimelineProps = {
  wasteLabel: string;
  bagCount: number;
  pickupDay: string;
  timeSlot: string;
  onBack: () => void;
};

const steps = [
  {
    title: 'Request details prepared',
    description: 'Waste stream and estimated bag count added.',
    state: 'complete',
  },
  {
    title: 'Sample pickup window selected',
    description: 'Your preferred date and time are included below.',
    state: 'complete',
  },
  {
    title: 'Collection service connected',
    description: 'A local collector has not received this demo request.',
    state: 'unavailable',
  },
  {
    title: 'Pickup completed',
    description: 'A real service would update this step after collection.',
    state: 'upcoming',
  },
] as const;

const colors = {
  ink: '#173B2B',
  muted: '#53665A',
  green: '#1F6B4B',
  paleGreen: '#E7EFE4',
  white: '#FFFFFF',
  border: '#E3E9E0',
  amber: '#805814',
  paleAmber: '#F8F0DF',
};

export function PickupStatusTimeline({
  wasteLabel,
  bagCount,
  pickupDay,
  timeSlot,
  onBack,
}: PickupStatusTimelineProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>REQUEST STATUS</Text>
      <Text accessibilityRole="header" style={styles.title}>
        Your request timeline
      </Text>
      <Text style={styles.subtitle}>
        See which steps are complete and where a real collection service would
        need to update the request.
      </Text>

      <View style={styles.summaryCard}>
        <View style={styles.summaryHeader}>
          <Text style={styles.summaryLabel}>SCHEDULED IN DEMO</Text>
          <View style={styles.statusPill}>
            <Text style={styles.statusPillText}>Sample</Text>
          </View>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryKey}>Waste stream</Text>
          <Text style={styles.summaryValue}>{wasteLabel}</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryKey}>Estimated amount</Text>
          <Text style={styles.summaryValue}>
            {bagCount} {bagCount === 1 ? 'bag' : 'bags'}
          </Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryKey}>Pickup window</Text>
          <View style={styles.windowValue}>
            <Text style={styles.summaryValue}>{pickupDay}</Text>
            <Text style={styles.windowTime}>{timeSlot}</Text>
          </View>
        </View>
      </View>

      <View style={styles.timelineHeader}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>
          Progress
        </Text>
        <Text style={styles.timelineCaption}>2 of 4 demo steps</Text>
      </View>

      <View style={styles.timeline}>
        {steps.map((step, index) => {
          const complete = step.state === 'complete';
          const unavailable = step.state === 'unavailable';
          const last = index === steps.length - 1;
          return (
            <View key={step.title} style={styles.stepRow}>
              <View style={styles.stepRail}>
                <View
                  style={[
                    styles.stepIcon,
                    complete && styles.stepIconComplete,
                    unavailable && styles.stepIconUnavailable,
                  ]}
                >
                  <Text
                    style={[
                      styles.stepIconText,
                      complete && styles.stepIconTextComplete,
                      unavailable && styles.stepIconTextUnavailable,
                    ]}
                  >
                    {complete ? '✓' : unavailable ? '!' : `${index + 1}`}
                  </Text>
                </View>
                {!last && (
                  <View
                    style={[
                      styles.connector,
                      complete && styles.connectorComplete,
                    ]}
                  />
                )}
              </View>
              <View style={styles.stepCopy}>
                <View style={styles.stepTitleRow}>
                  <Text style={styles.stepTitle}>{step.title}</Text>
                  {complete && <Text style={styles.completeLabel}>DONE</Text>}
                  {unavailable && (
                    <Text style={styles.unavailableLabel}>NOT CONNECTED</Text>
                  )}
                </View>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>Demo status only</Text>
        <Text style={styles.noticeText}>
          No collection service has received this request, so live status
          updates are not available yet.
        </Text>
      </View>

      <Link href="/history" asChild>
        <Pressable style={styles.historyButton} accessibilityRole="button">
          <Text style={styles.historyButtonText}>View collection history</Text>
          <Text style={styles.historyArrow}>›</Text>
        </Pressable>
      </Link>

      <Pressable
        onPress={onBack}
        style={styles.backButton}
        accessibilityRole="button"
      >
        <Text style={styles.backButtonText}>Back to request summary</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
  },
  eyebrow: {
    color: colors.green,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    color: colors.ink,
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '800',
    letterSpacing: -0.7,
    marginTop: 9,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  summaryCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 19,
    padding: 17,
    marginTop: 20,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  summaryLabel: {
    color: '#718176',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  statusPill: {
    backgroundColor: colors.paleGreen,
    borderRadius: 12,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  statusPillText: {
    color: colors.green,
    fontSize: 9,
    fontWeight: '800',
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  summaryKey: {
    color: colors.muted,
    fontSize: 11,
  },
  summaryValue: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'right',
  },
  windowValue: {
    alignItems: 'flex-end',
    flexShrink: 1,
  },
  windowTime: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 3,
    textAlign: 'right',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#EEF1EC',
    marginVertical: 11,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 24,
    marginBottom: 15,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  timelineCaption: {
    color: '#718176',
    fontSize: 10,
  },
  timeline: {
    paddingBottom: 4,
  },
  stepRow: {
    flexDirection: 'row',
    minHeight: 72,
  },
  stepRail: {
    width: 32,
    alignItems: 'center',
    marginRight: 11,
  },
  stepIcon: {
    width: 25,
    height: 25,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: '#C7D0C8',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    zIndex: 1,
  },
  stepIconComplete: {
    backgroundColor: colors.green,
    borderColor: colors.green,
  },
  stepIconUnavailable: {
    backgroundColor: colors.paleAmber,
    borderColor: '#D9B66B',
  },
  stepIconText: {
    color: '#829087',
    fontSize: 10,
    fontWeight: '800',
  },
  stepIconTextComplete: {
    color: colors.white,
  },
  stepIconTextUnavailable: {
    color: colors.amber,
  },
  connector: {
    position: 'absolute',
    top: 24,
    bottom: -1,
    width: 2,
    backgroundColor: '#E1E7E0',
  },
  connectorComplete: {
    backgroundColor: '#9EC6A8',
  },
  stepCopy: {
    flex: 1,
    paddingBottom: 17,
  },
  stepTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
  },
  stepTitle: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '800',
  },
  completeLabel: {
    color: colors.green,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  unavailableLabel: {
    color: colors.amber,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  stepDescription: {
    color: colors.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 4,
  },
  notice: {
    backgroundColor: colors.paleAmber,
    borderRadius: 16,
    padding: 14,
    marginTop: 9,
  },
  noticeTitle: {
    color: colors.amber,
    fontSize: 12,
    fontWeight: '800',
  },
  noticeText: {
    color: '#6D5A3A',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },
  historyButton: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyButtonText: { color: colors.green, fontSize: 13, fontWeight: '800' },
  historyArrow: { color: colors.green, fontSize: 22, lineHeight: 22 },
  backButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    marginTop: 8,
  },
  backButtonText: {
    color: colors.green,
    fontSize: 12,
    fontWeight: '800',
  },
});
