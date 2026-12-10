import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const campusTips = [
  { mark: '01', title: 'Find your everyday', copy: 'Browse useful little things for lectures, study sessions and dorm life.' },
  { mark: '02', title: 'See what is in stock', copy: 'Each category opens a live list maintained by your campus shop.' },
  { mark: '03', title: 'Pick up on campus', copy: 'CampusStore is a browsing demo. Ask the student shop about availability.' },
];

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>A SMALL CAMPUS GUIDE</Text>
        <Text style={styles.title}>The little things{ '\n' }add up.</Text>
        <Text style={styles.intro}>CampusStore keeps student essentials close at hand—from the first lecture to the last study break.</Text>
        <View style={styles.note}><Text style={styles.noteMark}>✳</Text><View style={styles.noteCopy}><Text style={styles.noteTitle}>Made for student life</Text><Text style={styles.noteText}>Browse original campus categories and a live catalogue from your campus shop.</Text></View></View>
        <Text style={styles.sectionTitle}>How to explore</Text>
        {campusTips.map((tip) => (
          <View key={tip.mark} style={styles.tipCard}>
            <Text style={styles.tipMark}>{tip.mark}</Text>
            <View style={styles.tipCopy}><Text style={styles.tipTitle}>{tip.title}</Text><Text style={styles.tipText}>{tip.copy}</Text></View>
          </View>
        ))}
        <Text style={styles.disclaimer}>The ADD button is a class-project placeholder; this app does not place orders or manage a cart.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F7F2' },
  content: { paddingHorizontal: 22, paddingTop: 28, paddingBottom: 34 },
  eyebrow: { color: '#668775', fontSize: 10, fontWeight: '900', letterSpacing: 1.5 },
  title: { color: '#20332B', fontSize: 34, lineHeight: 40, fontWeight: '800', marginTop: 12 },
  intro: { color: '#68766E', fontSize: 15, lineHeight: 24, marginTop: 12 },
  note: { backgroundColor: '#173F30', borderRadius: 18, padding: 18, marginTop: 25, flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  noteMark: { color: '#F5C36A', fontSize: 22 },
  noteCopy: { flex: 1 },
  noteTitle: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
  noteText: { color: '#D4DFD6', fontSize: 13, lineHeight: 20, marginTop: 6 },
  sectionTitle: { color: '#20332B', fontSize: 20, fontWeight: '800', marginTop: 30, marginBottom: 13 },
  tipCard: { flexDirection: 'row', gap: 13, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#E7E5DF' },
  tipMark: { color: '#C67F42', fontWeight: '900', fontSize: 11, paddingTop: 3 },
  tipCopy: { flex: 1 },
  tipTitle: { color: '#20332B', fontSize: 15, fontWeight: '800' },
  tipText: { color: '#728078', fontSize: 13, lineHeight: 20, marginTop: 4 },
  disclaimer: { color: '#829188', fontSize: 12, lineHeight: 18, marginTop: 24 },
});
