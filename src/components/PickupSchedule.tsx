import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type ScheduleDay = {
  key: string;
  weekday: string;
  day: string;
  month: string;
  fullDate: string;
};

export type PickupScheduleSelection = {
  day: ScheduleDay;
  timeSlot: string;
};

type PickupScheduleProps = {
  wasteLabel: string;
  bagCount: number;
  onBack: () => void;
  onConfirm: (selection: PickupScheduleSelection) => void;
};

const timeSlots = [
  { label: 'Morning', range: '9:00 AM – 12:00 PM' },
  { label: 'Afternoon', range: '12:00 PM – 3:00 PM' },
  { label: 'Late afternoon', range: '3:00 PM – 6:00 PM' },
];

function createSampleDays(): ScheduleDay[] {
  const today = new Date();
  return Array.from({ length: 5 }, (_, index) => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + index + 1,
    );
    const key = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
    return {
      key,
      weekday: new Intl.DateTimeFormat('en', { weekday: 'short' }).format(date),
      day: new Intl.DateTimeFormat('en', { day: 'numeric' }).format(date),
      month: new Intl.DateTimeFormat('en', { month: 'short' }).format(date),
      fullDate: new Intl.DateTimeFormat('en', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      }).format(date),
    };
  });
}

const colors = {
  ink: '#173B2B',
  muted: '#53665A',
  green: '#1F6B4B',
  paleGreen: '#E7EFE4',
  white: '#FFFFFF',
  border: '#E3E9E0',
  error: '#A33C36',
};

export function PickupSchedule({
  wasteLabel,
  bagCount,
  onBack,
  onConfirm,
}: PickupScheduleProps) {
  const [days] = useState(createSampleDays);
  const [selectedDay, setSelectedDay] = useState<ScheduleDay | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [error, setError] = useState('');

  function confirmSelection() {
    const selectedSlotDetails = timeSlots.find(
      (slot) => slot.label === selectedSlot,
    );
    if (!selectedDay || !selectedSlotDetails) {
      setError('Choose a day and time window to continue.');
      return;
    }
    setError('');
    onConfirm({ day: selectedDay, timeSlot: selectedSlotDetails.range });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>PICKUP SCHEDULING</Text>
      <Text accessibilityRole="header" style={styles.title}>
        Choose a day and time
      </Text>
      <Text style={styles.subtitle}>
        Pick a sample collection window for your {wasteLabel.toLowerCase()} request.
      </Text>

      <View style={styles.requestSummary}>
        <Text style={styles.requestSummaryLabel}>REQUEST</Text>
        <Text style={styles.requestSummaryValue}>
          {wasteLabel} · {bagCount} {bagCount === 1 ? 'bag' : 'bags'}
        </Text>
      </View>

      <Text accessibilityRole="header" style={styles.sectionTitle}>
        Select a day
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.dayList}
      >
        {days.map((day) => {
          const selected = selectedDay?.key === day.key;
          return (
            <Pressable
              key={day.key}
              onPress={() => {
                setSelectedDay(day);
                setError('');
              }}
              accessibilityRole="button"
              accessibilityLabel={`${day.weekday}, ${day.month} ${day.day}`}
              accessibilityState={{ selected }}
              style={[styles.dayCard, selected && styles.dayCardSelected]}
            >
              <Text style={[styles.dayWeekday, selected && styles.dayTextSelected]}>
                {day.weekday}
              </Text>
              <Text style={[styles.dayNumber, selected && styles.dayTextSelected]}>
                {day.day}
              </Text>
              <Text style={[styles.dayMonth, selected && styles.dayTextSelected]}>
                {day.month}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <Text accessibilityRole="header" style={styles.sectionTitle}>
        Select a time window
      </Text>
      <View style={styles.slotList}>
        {timeSlots.map((slot) => {
          const selected = selectedSlot === slot.label;
          return (
            <Pressable
              key={slot.label}
              onPress={() => {
                setSelectedSlot(slot.label);
                setError('');
              }}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={[styles.slotCard, selected && styles.slotCardSelected]}
            >
              <View style={styles.slotCopy}>
                <Text style={styles.slotTitle}>{slot.label}</Text>
                <Text style={styles.slotRange}>{slot.range}</Text>
              </View>
              <View style={[styles.radio, selected && styles.radioSelected]}>
                {selected && <View style={styles.radioDot} />}
              </View>
            </Pressable>
          );
        })}
      </View>

      {error.length > 0 && <Text style={styles.errorText}>{error}</Text>}

      <View style={styles.demoNotice}>
        <Text style={styles.demoNoticeTitle}>Sample availability</Text>
        <Text style={styles.demoNoticeText}>
          These dates and time windows are for the demo. A real collection service
          would confirm its availability.
        </Text>
      </View>

      <Pressable
        onPress={confirmSelection}
        style={styles.primaryButton}
        accessibilityRole="button"
      >
        <Text style={styles.primaryButtonText}>Review demo schedule</Text>
        <Text style={styles.buttonArrow} accessibilityElementsHidden>
          →
        </Text>
      </Pressable>
      <Pressable
        onPress={onBack}
        style={styles.backButton}
        accessibilityRole="button"
      >
        <Text style={styles.backButtonText}>Back to request details</Text>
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
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  requestSummary: {
    backgroundColor: colors.paleGreen,
    borderRadius: 15,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 18,
    marginBottom: 23,
  },
  requestSummaryLabel: {
    color: colors.green,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  requestSummaryValue: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 4,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 11,
  },
  dayList: {
    gap: 9,
    paddingRight: 22,
    paddingBottom: 20,
  },
  dayCard: {
    width: 64,
    minHeight: 82,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
  },
  dayCardSelected: {
    backgroundColor: colors.green,
    borderColor: colors.green,
  },
  dayWeekday: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '700',
  },
  dayNumber: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 2,
  },
  dayMonth: {
    color: colors.muted,
    fontSize: 10,
    marginTop: 1,
  },
  dayTextSelected: {
    color: colors.white,
  },
  slotList: {
    gap: 9,
  },
  slotCard: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  slotCardSelected: {
    borderColor: colors.green,
    backgroundColor: '#F5FAF5',
  },
  slotCopy: {
    gap: 4,
  },
  slotTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  slotRange: {
    color: colors.muted,
    fontSize: 11,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#A7B3A9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.green,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.green,
  },
  errorText: {
    color: colors.error,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 10,
  },
  demoNotice: {
    backgroundColor: '#F8F0DF',
    borderRadius: 16,
    padding: 14,
    marginTop: 18,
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
  buttonArrow: {
    color: colors.white,
    fontSize: 19,
    fontWeight: '700',
  },
  backButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 46,
    marginTop: 5,
  },
  backButtonText: {
    color: colors.green,
    fontSize: 12,
    fontWeight: '800',
  },
});
