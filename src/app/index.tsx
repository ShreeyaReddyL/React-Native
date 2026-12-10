import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>C</Text></View>
            <Text style={styles.brand}>CAMPUSSTORE</Text>
          </View>
          <Text style={styles.tagline}>Ready for your next class?</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>⌖</Text>
            <View>
              <Text style={styles.locationTitle}>YOUR CAMPUS</Text>
              <Text style={styles.locationSubtitle}>Student pickup, close to class</Text>
            </View>
          </View>
        </View>
        <View style={styles.searchSection}>
          <Text style={styles.searchLabel}>A LITTLE SOMETHING FOR TODAY</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search campus essentials"
            placeholderTextColor="#7A8980"
          />
        </View>
        <View style={styles.categorySection}>
          <Text style={styles.kicker}>FIND YOUR EVERYDAY</Text>
          <Text style={styles.sectionTitle}>Shop by category</Text>
          <Text style={styles.intro}>The little essentials that make campus life run smoothly.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F7F2' },
  content: { flexGrow: 1, paddingBottom: 32 },
  header: { backgroundColor: '#173F30', paddingHorizontal: 22, paddingTop: 24, paddingBottom: 28, borderBottomLeftRadius: 26, borderBottomRightRadius: 26 },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  brandMark: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#F5C36A', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  brandMarkText: { color: '#173F30', fontSize: 21, fontWeight: '900' },
  brand: { color: '#FFFFFF', fontSize: 14, fontWeight: '900', letterSpacing: 1.2 },
  tagline: { color: '#FFFFFF', fontSize: 30, fontWeight: '800', marginTop: 28 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20 },
  locationIcon: { color: '#F5C36A', fontSize: 24 },
  locationTitle: { color: '#F5C36A', fontSize: 10, letterSpacing: 1.2, fontWeight: '800' },
  locationSubtitle: { color: '#D4DFD6', fontSize: 13, marginTop: 3 },
  searchSection: { paddingHorizontal: 22, paddingTop: 24 },
  searchLabel: { color: '#668775', fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 9 },
  searchInput: { minHeight: 52, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E7E5DF', borderRadius: 14, paddingHorizontal: 15, fontSize: 15, color: '#20332B' },
  categorySection: { paddingHorizontal: 22, paddingTop: 30 },
  kicker: { color: '#668775', fontSize: 10, fontWeight: '900', letterSpacing: 1.4 },
  sectionTitle: { color: '#20332B', fontSize: 24, fontWeight: '800', marginTop: 5 },
  intro: { color: '#68766E', fontSize: 14, lineHeight: 21, marginTop: 8 },
});
