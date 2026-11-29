import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />
      <View style={styles.content}>
        <View style={styles.mark} accessibilityLabel="WasteWise leaf mark">
          <Text style={styles.markText}>W</Text>
        </View>
        <Text style={styles.eyebrow}>A COMMUNITY WASTE PROJECT</Text>
        <Text style={styles.title}>WasteWise</Text>
        <Text style={styles.description}>
          Helping neighborhoods collect, recycle, and turn waste into useful
          resources.
        </Text>
        <View style={styles.note}>
          <Text style={styles.noteTitle}>Small actions. Cleaner communities.</Text>
          <Text style={styles.noteBody}>
            This app will connect residents with local waste collection and
            recycling services.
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
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  content: {
    alignItems: 'flex-start',
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
  },
  mark: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#1F6B4B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 36,
  },
  markText: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
  },
  eyebrow: {
    color: '#52735E',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  title: {
    color: '#173B2B',
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: -1.5,
  },
  description: {
    color: '#53665A',
    fontSize: 17,
    lineHeight: 26,
    marginTop: 14,
    maxWidth: 360,
  },
  note: {
    backgroundColor: '#E7EFE4',
    borderRadius: 20,
    padding: 20,
    marginTop: 36,
    width: '100%',
  },
  noteTitle: {
    color: '#173B2B',
    fontSize: 16,
    fontWeight: '700',
  },
  noteBody: {
    color: '#53665A',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
});
