import { useState } from 'react';
import { ScrollView, StyleSheet, Text, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

type StreamKey = 'wet' | 'dry' | 'sanitary' | 'special';
type FilterKey = 'all' | StreamKey;

type WasteStream = {
  key: StreamKey;
  shortLabel: string;
  title: string;
  mark: string;
  color: string;
  tint: string;
  description: string;
  examples: string[];
  tip: string;
};

const streams: WasteStream[] = [
  {
    key: 'wet',
    shortLabel: 'Wet',
    title: 'Wet waste',
    mark: 'W',
    color: '#2F7953',
    tint: '#E8F2E8',
    description: 'Organic waste that can break down naturally.',
    examples: [
      'Kitchen and leftover food',
      'Fruit and vegetable scraps',
      'Flowers and similar biodegradable waste',
    ],
    tip: 'Keep this stream separate. Check whether your area collects it or supports composting.',
  },
  {
    key: 'dry',
    shortLabel: 'Dry',
    title: 'Dry waste',
    mark: 'D',
    color: '#426B9A',
    tint: '#EAF0F8',
    description: 'Dry materials, both recyclable and non-recyclable.',
    examples: [
      'Paper and cardboard',
      'Plastic, metal, and glass items',
      'Cloth, rubber, and other dry materials',
    ],
    tip: 'Keep items dry and follow local guidance on which materials are accepted for recycling.',
  },
  {
    key: 'sanitary',
    shortLabel: 'Sanitary',
    title: 'Sanitary waste',
    mark: 'S',
    color: '#A44F70',
    tint: '#F7EAF0',
    description: 'Used personal-care products that need separate handling.',
    examples: [
      'Diapers and incontinence sheets',
      'Sanitary pads, tampons, and similar products',
      'Other used sanitary products',
    ],
    tip: 'Wrap securely and hand over in the way your local body or collection service instructs.',
  },
  {
    key: 'special',
    shortLabel: 'Special care',
    title: 'Special-care waste',
    mark: '!',
    color: '#9B6B1E',
    tint: '#F8F0DF',
    description: 'Household items that need extra care during collection.',
    examples: [
      'Waste batteries and CFL or tube lights',
      'Expired medicines and broken mercury thermometers',
      'Paint or pesticide containers and similar items',
    ],
    tip: 'Keep these apart from wet, dry, and sanitary waste. Use a notified collection or drop-off point.',
  },
];

const filters: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All streams' },
  { key: 'wet', label: 'Wet' },
  { key: 'dry', label: 'Dry' },
  { key: 'sanitary', label: 'Sanitary' },
  { key: 'special', label: 'Special care' },
];

const colors = {
  background: '#F4F7F0',
  ink: '#173B2B',
  muted: '#53665A',
  green: '#1F6B4B',
  white: '#FFFFFF',
  border: '#E3E9E0',
};

export default function RecycleScreen() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const visibleStreams =
    activeFilter === 'all'
      ? streams
      : streams.filter((stream) => stream.key === activeFilter);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.eyebrow}>SORTING GUIDE</Text>
        <Text accessibilityRole="header" style={styles.title}>
          Where does it go?
        </Text>
        <Text style={styles.subtitle}>
          In India, household waste is separated into four streams. Check your
          local collection instructions before setting it out.
        </Text>

        <View style={styles.frameworkNote}>
          <Text style={styles.frameworkTitle}>Start with four streams</Text>
          <Text style={styles.frameworkBody}>
            Wet, dry, sanitary, and special-care waste each need their own
            container or handover route.
          </Text>
        </View>

        <Link href="/centers" asChild>
          <Pressable style={styles.directoryButton} accessibilityRole="button">
            <View style={styles.directoryMark}><Text style={styles.directoryMarkText}>↗</Text></View>
            <View style={styles.directoryCopy}>
              <Text style={styles.directoryTitle}>Find recycling options in Pune</Text>
              <Text style={styles.directorySubtitle}>Browse verified e-waste processors</Text>
            </View>
            <Text style={styles.directoryArrow}>›</Text>
          </Pressable>
        </Link>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterList}
          style={styles.filterScroll}
        >
          {filters.map((filter) => {
            const selected = activeFilter === filter.key;
            return (
              <Pressable
                key={filter.key}
                onPress={() => setActiveFilter(filter.key)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={[styles.filterChip, selected && styles.filterChipSelected]}
              >
                <Text
                  style={[
                    styles.filterText,
                    selected && styles.filterTextSelected,
                  ]}
                >
                  {filter.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.streamList}>
          {visibleStreams.map((stream) => (
            <View key={stream.key} style={styles.streamCard}>
              <View style={styles.streamHeader}>
                <View
                  style={[styles.streamMark, { backgroundColor: stream.tint }]}
                  accessibilityElementsHidden
                >
                  <Text style={[styles.streamMarkText, { color: stream.color }]}>
                    {stream.mark}
                  </Text>
                </View>
                <View style={styles.streamHeading}>
                  <Text style={styles.streamTitle}>{stream.title}</Text>
                  <Text style={styles.streamDescription}>
                    {stream.description}
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <Text style={styles.examplesLabel}>COMMON EXAMPLES</Text>
              {stream.examples.map((example) => (
                <View key={example} style={styles.exampleRow}>
                  <View
                    style={[styles.exampleDot, { backgroundColor: stream.color }]}
                  />
                  <Text style={styles.exampleText}>{example}</Text>
                </View>
              ))}

              <View style={[styles.tipBox, { backgroundColor: stream.tint }]}>
                <Text style={[styles.tipLabel, { color: stream.color }]}>TIP</Text>
                <Text style={styles.tipText}>{stream.tip}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.localNote}>
          <Text style={styles.localNoteTitle}>Local rules can vary</Text>
          <Text style={styles.localNoteBody}>
            Bin colors, accepted recyclables, and pickup or drop-off options are
            set locally. Garden and construction waste may have separate
            instructions too.
          </Text>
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
    fontSize: 31,
    lineHeight: 37,
    fontWeight: '800',
    letterSpacing: -0.8,
    marginTop: 9,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  frameworkNote: {
    backgroundColor: '#E7EFE4',
    borderRadius: 18,
    paddingHorizontal: 17,
    paddingVertical: 15,
    marginTop: 20,
  },
  frameworkTitle: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
  },
  frameworkBody: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },
  directoryButton: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DCE7DB',
    borderWidth: 1,
    borderRadius: 17,
    padding: 14,
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  directoryMark: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#E7EFE4', alignItems: 'center', justifyContent: 'center' },
  directoryMarkText: { color: '#1F6B4B', fontSize: 18, fontWeight: '800' },
  directoryCopy: { flex: 1 },
  directoryTitle: { color: '#173B2B', fontSize: 13, fontWeight: '800' },
  directorySubtitle: { color: '#53665A', fontSize: 11, marginTop: 3 },
  directoryArrow: { color: '#1F6B4B', fontSize: 23 },
  filterScroll: {
    marginTop: 20,
    marginHorizontal: -22,
    flexGrow: 0,
  },
  filterList: {
    paddingHorizontal: 22,
    gap: 8,
  },
  filterChip: {
    minHeight: 38,
    justifyContent: 'center',
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  filterChipSelected: {
    borderColor: colors.green,
    backgroundColor: colors.green,
  },
  filterText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  filterTextSelected: {
    color: colors.white,
  },
  streamList: {
    gap: 13,
    marginTop: 16,
  },
  streamCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    padding: 17,
  },
  streamHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  streamMark: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  streamMarkText: {
    fontSize: 17,
    fontWeight: '800',
  },
  streamHeading: {
    flex: 1,
  },
  streamTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
  },
  streamDescription: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 17,
    marginTop: 3,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEF1EC',
    marginVertical: 14,
  },
  examplesLabel: {
    color: '#718176',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 8,
  },
  exampleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    marginTop: 5,
  },
  exampleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
  },
  exampleText: {
    color: colors.ink,
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
  },
  tipBox: {
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 14,
  },
  tipLabel: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  tipText: {
    color: colors.ink,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 4,
  },
  localNote: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginTop: 18,
  },
  localNoteTitle: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  localNoteBody: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
});
