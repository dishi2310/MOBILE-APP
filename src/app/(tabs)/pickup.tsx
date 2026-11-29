import { useState } from 'react';
import {
  PickupSchedule,
  type PickupScheduleSelection,
} from '@/components/PickupSchedule';
import { PickupStatusTimeline } from '@/components/PickupStatusTimeline';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { saveCollectionRequest } from '@/lib/wastewiseStorage';

type WasteKey = 'wet' | 'dry' | 'sanitary' | 'special';
type WasteOption = {
  key: WasteKey;
  label: string;
  description: string;
  color: string;
  tint: string;
};
type PickupRequest = {
  wasteLabel: string;
  bagCount: number;
  notes: string;
  pickupDay: string;
  timeSlot: string;
};
type PickupRequestDraft = Pick<PickupRequest, 'wasteLabel' | 'bagCount' | 'notes'>;

const wasteOptions: WasteOption[] = [
  {
    key: 'wet',
    label: 'Wet waste',
    description: 'Food and other organic waste',
    color: '#2F7953',
    tint: '#E8F2E8',
  },
  {
    key: 'dry',
    label: 'Dry waste',
    description: 'Paper, plastic, metal, and glass',
    color: '#426B9A',
    tint: '#EAF0F8',
  },
  {
    key: 'sanitary',
    label: 'Sanitary waste',
    description: 'Wrapped personal-care waste',
    color: '#A44F70',
    tint: '#F7EAF0',
  },
  {
    key: 'special',
    label: 'Special-care waste',
    description: 'Items needing a separate handover',
    color: '#9B6B1E',
    tint: '#F8F0DF',
  },
];

const colors = {
  background: '#F4F7F0',
  ink: '#173B2B',
  muted: '#53665A',
  green: '#1F6B4B',
  white: '#FFFFFF',
  border: '#E3E9E0',
  error: '#A33C36',
};

export default function PickupScreen() {
  const [selectedWaste, setSelectedWaste] = useState<WasteKey | null>(null);
  const [bagCount, setBagCount] = useState(1);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [draftRequest, setDraftRequest] = useState<PickupRequestDraft | null>(null);
  const [request, setRequest] = useState<PickupRequest | null>(null);
  const [showTracking, setShowTracking] = useState(false);
  const [storageMessage, setStorageMessage] = useState('');

  function prepareRequest() {
    const selectedOption = wasteOptions.find(
      (option) => option.key === selectedWaste,
    );
    if (!selectedOption) {
      setError('Choose a waste stream to continue.');
      return;
    }

    setError('');
    setDraftRequest({
      wasteLabel: selectedOption.label,
      bagCount,
      notes: notes.trim(),
    });
  }

  async function confirmSchedule(selection: PickupScheduleSelection) {
    if (!draftRequest) return;
    const scheduledRequest = {
      ...draftRequest,
      pickupDay: selection.day.fullDate,
      timeSlot: selection.timeSlot,
    };
    setRequest(scheduledRequest);
    const saved = await saveCollectionRequest({
      ...scheduledRequest,
      id: `${Date.now()}`,
      createdAt: new Date().toISOString(),
    });
    setStorageMessage(saved ? 'Saved on this device.' : 'Request prepared, but local saving failed.');
    setDraftRequest(null);
  }

  function resetForm() {
    setSelectedWaste(null);
    setBagCount(1);
    setNotes('');
    setError('');
    setDraftRequest(null);
    setRequest(null);
    setShowTracking(false);
    setStorageMessage('');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {!draftRequest && !request && (
          <Text style={styles.eyebrow}>PICKUP REQUEST</Text>
        )}
        {request ? (
          showTracking ? (
            <PickupStatusTimeline
              wasteLabel={request.wasteLabel}
              bagCount={request.bagCount}
              pickupDay={request.pickupDay}
              timeSlot={request.timeSlot}
              onBack={() => setShowTracking(false)}
            />
          ) : (
          <View style={styles.confirmation}>
            <View style={styles.confirmationMark} accessibilityElementsHidden>
              <Text style={styles.confirmationMarkText}>✓</Text>
            </View>
            <Text accessibilityRole="header" style={styles.title}>
              Demo schedule prepared
            </Text>
            <Text style={styles.subtitle}>
              Review your request details and selected collection window.
            </Text>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>REQUEST SUMMARY</Text>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Waste stream</Text>
                <Text style={styles.summaryValue}>{request.wasteLabel}</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Estimated amount</Text>
                <Text style={styles.summaryValue}>
                  {request.bagCount} {request.bagCount === 1 ? 'bag' : 'bags'}
                </Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Requested day</Text>
                <Text style={styles.summaryValue}>{request.pickupDay}</Text>
              </View>
              <View style={styles.summaryDivider} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryKey}>Time window</Text>
                <Text style={styles.summaryValue}>{request.timeSlot}</Text>
              </View>
              {request.notes.length > 0 && (
                <>
                  <View style={styles.summaryDivider} />
                  <Text style={styles.summaryKey}>Your note</Text>
                  <Text style={styles.summaryNote}>{request.notes}</Text>
                </>
              )}
            </View>

            <View style={styles.demoNotice}>
              <Text style={styles.demoNoticeTitle}>Local demo only</Text>
              <Text style={styles.demoNoticeText}>
                This demo request is saved on your device. It is not sent to a collection service.
              </Text>
            </View>
            {!!storageMessage && <Text style={styles.storageMessage}>{storageMessage}</Text>}

            <Pressable
              onPress={() => setShowTracking(true)}
              style={styles.primaryButton}
              accessibilityRole="button"
            >
              <Text style={styles.primaryButtonText}>Track demo request</Text>
              <Text style={styles.primaryButtonArrow} accessibilityElementsHidden>
                →
              </Text>
            </Pressable>

            <Pressable
              onPress={resetForm}
              style={styles.secondaryButton}
              accessibilityRole="button"
            >
              <Text style={styles.secondaryButtonText}>Create another request</Text>
            </Pressable>
          </View>
          )
        ) : draftRequest ? (
          <PickupSchedule
            wasteLabel={draftRequest.wasteLabel}
            bagCount={draftRequest.bagCount}
            onBack={() => setDraftRequest(null)}
            onConfirm={confirmSchedule}
          />
        ) : (
          <>
            <Text accessibilityRole="header" style={styles.title}>
              What would you like collected?
            </Text>
            <Text style={styles.subtitle}>
              Choose one waste stream and estimate the number of bags, then
              select a sample pickup window.
            </Text>

            <Text accessibilityRole="header" style={styles.sectionTitle}>
              Waste stream
            </Text>
            <View style={styles.optionGrid}>
              {wasteOptions.map((option) => {
                const selected = selectedWaste === option.key;
                return (
                  <Pressable
                    key={option.key}
                    onPress={() => {
                      setSelectedWaste(option.key);
                      setError('');
                    }}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    style={[
                      styles.optionCard,
                      selected && styles.optionCardSelected,
                    ]}
                  >
                    <View
                      style={[
                        styles.optionMark,
                        { backgroundColor: option.tint },
                      ]}
                    >
                      <Text style={[styles.optionMarkText, { color: option.color }]}>
                        {option.label.charAt(0)}
                      </Text>
                    </View>
                    <Text style={styles.optionTitle}>{option.label}</Text>
                    <Text style={styles.optionDescription}>
                      {option.description}
                    </Text>
                    {selected && (
                      <Text style={styles.selectedLabel}>Selected</Text>
                    )}
                  </Pressable>
                );
              })}
            </View>
            {error.length > 0 && (
              <Text style={styles.errorText}>{error}</Text>
            )}

            <View style={styles.amountHeader}>
              <View style={styles.amountCopy}>
                <Text accessibilityRole="header" style={styles.sectionTitle}>
                  Estimated amount
                </Text>
                <Text style={styles.fieldHint}>How many bags?</Text>
              </View>
              <View style={styles.stepper}>
                <Pressable
                  onPress={() => setBagCount((count) => Math.max(1, count - 1))}
                  disabled={bagCount <= 1}
                  accessibilityRole="button"
                  accessibilityLabel="Decrease bag count"
                  accessibilityState={{ disabled: bagCount <= 1 }}
                  style={[
                    styles.stepperButton,
                    bagCount <= 1 && styles.stepperButtonDisabled,
                  ]}
                >
                  <Text style={styles.stepperText}>−</Text>
                </Pressable>
                <Text
                  accessibilityLabel={`${bagCount} ${bagCount === 1 ? 'bag' : 'bags'}`}
                  style={styles.bagCount}
                >
                  {bagCount}
                </Text>
                <Pressable
                  onPress={() => setBagCount((count) => Math.min(8, count + 1))}
                  disabled={bagCount >= 8}
                  accessibilityRole="button"
                  accessibilityLabel="Increase bag count"
                  accessibilityState={{ disabled: bagCount >= 8 }}
                  style={[
                    styles.stepperButton,
                    bagCount >= 8 && styles.stepperButtonDisabled,
                  ]}
                >
                  <Text style={styles.stepperText}>+</Text>
                </Pressable>
              </View>
            </View>
            <Text style={styles.quantityNote}>From 1 to 8 bags per request</Text>

            <View style={styles.notesHeader}>
              <Text accessibilityRole="header" style={styles.sectionTitle}>
                Pickup notes
              </Text>
              <Text style={styles.optionalLabel}>OPTIONAL</Text>
            </View>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Add a short note about the waste"
              placeholderTextColor="#849187"
              multiline
              maxLength={180}
              textAlignVertical="top"
              accessibilityLabel="Optional pickup notes"
              style={styles.notesInput}
            />
            <Text style={styles.characterCount}>{notes.length}/180</Text>

            <View style={styles.localNotice}>
              <Text style={styles.localNoticeTitle}>Collection options vary</Text>
              <Text style={styles.localNoticeText}>
                Accepted materials and special-care drop-off routes depend on
                your local collection service.
              </Text>
            </View>

            <Pressable
              onPress={prepareRequest}
              style={styles.primaryButton}
              accessibilityRole="button"
            >
              <Text style={styles.primaryButtonText}>Choose a pickup time</Text>
              <Text style={styles.primaryButtonArrow} accessibilityElementsHidden>
                →
              </Text>
            </Pressable>
          </>
        )}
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
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 32,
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
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 13,
  },
  optionCard: {
    width: '48%',
    minHeight: 130,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 13,
  },
  optionCardSelected: {
    borderColor: colors.green,
    borderWidth: 2,
  },
  optionMark: {
    width: 31,
    height: 31,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  optionMarkText: {
    fontSize: 13,
    fontWeight: '800',
  },
  optionTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  optionDescription: {
    color: colors.muted,
    fontSize: 10,
    lineHeight: 14,
    marginTop: 4,
  },
  selectedLabel: {
    color: colors.green,
    fontSize: 9,
    fontWeight: '800',
    marginTop: 7,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 9,
  },
  amountHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  amountCopy: {
    flex: 1,
  },
  fieldHint: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 4,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 15,
    padding: 5,
  },
  stepperButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: '#E7EFE4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperButtonDisabled: {
    opacity: 0.45,
  },
  stepperText: {
    color: colors.green,
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 24,
  },
  bagCount: {
    color: colors.ink,
    minWidth: 18,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '800',
  },
  quantityNote: {
    color: '#718176',
    textAlign: 'right',
    fontSize: 10,
    marginTop: 5,
  },
  notesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 23,
    marginBottom: 10,
  },
  optionalLabel: {
    color: '#718176',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  notesInput: {
    minHeight: 94,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.white,
    padding: 14,
    color: colors.ink,
    fontSize: 13,
    lineHeight: 19,
  },
  characterCount: {
    color: '#718176',
    textAlign: 'right',
    fontSize: 10,
    marginTop: 5,
  },
  localNotice: {
    backgroundColor: '#E7EFE4',
    borderRadius: 16,
    padding: 15,
    marginTop: 18,
  },
  localNoticeTitle: {
    color: colors.ink,
    fontSize: 12,
    fontWeight: '800',
  },
  localNoticeText: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },
  primaryButton: {
    minHeight: 52,
    backgroundColor: colors.green,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
    marginTop: 18,
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '800',
  },
  primaryButtonArrow: {
    color: colors.white,
    fontSize: 19,
    fontWeight: '700',
  },
  confirmation: {
    marginTop: 16,
  },
  confirmationMark: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#E2F1E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  confirmationMarkText: {
    color: colors.green,
    fontSize: 25,
    fontWeight: '800',
  },
  summaryCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 19,
    padding: 18,
    marginTop: 22,
  },
  summaryLabel: {
    color: '#718176',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  summaryKey: {
    color: colors.muted,
    fontSize: 12,
  },
  summaryValue: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'right',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#EEF1EC',
    marginVertical: 13,
  },
  summaryNote: {
    color: colors.ink,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  demoNotice: {
    backgroundColor: '#F8F0DF',
    borderRadius: 16,
    padding: 15,
    marginTop: 16,
  },
  demoNoticeTitle: {
    color: '#805814',
    fontSize: 12,
    fontWeight: '800',
  },
  demoNoticeText: {
    color: '#6D5A3A',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },
  storageMessage: {
    color: colors.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 9,
  },
  secondaryButton: {
    minHeight: 50,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    marginTop: 18,
  },
  secondaryButtonText: {
    color: colors.green,
    fontSize: 13,
    fontWeight: '800',
  },
});
