import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type SectionPlaceholderProps = {
  title: string;
  description: string;
};

export function SectionPlaceholder({
  title,
  description,
}: SectionPlaceholderProps) {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>WASTEWISE</Text>
        <Text accessibilityRole="header" style={styles.title}>
          {title}
        </Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>This section is taking shape</Text>
          <Text style={styles.cardBody}>
            More features will be added here in the next project steps.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F7F0',
    paddingHorizontal: 24,
  },
  content: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    paddingTop: 52,
  },
  eyebrow: {
    color: '#52735E',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    color: '#173B2B',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.8,
    marginTop: 12,
  },
  description: {
    color: '#53665A',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
  },
  card: {
    backgroundColor: '#E7EFE4',
    borderRadius: 20,
    padding: 20,
    marginTop: 28,
  },
  cardTitle: {
    color: '#173B2B',
    fontSize: 16,
    fontWeight: '700',
  },
  cardBody: {
    color: '#53665A',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
});
