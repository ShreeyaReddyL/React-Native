import { useEffect, useState } from 'react';
import { ActivityIndicator, Keyboard, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import CategoryCard from '@/components/CategoryCard';
import type { Category } from '@/types/category';
import { supabase } from '../../../utils/supabase';

type HomeState = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; categories: Category[] };

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [homeState, setHomeState] = useState<HomeState>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    const fetchCategories = async () => {
      await Promise.resolve();
      if (!supabase) {
        if (active) setHomeState({ status: 'error', message: 'Supabase is not configured. Copy .env.example to .env and set your project URL and publishable key.' });
        return;
      }
      const { data, error } = await supabase.from('category').select('id,name,image').order('name');
      if (!active) return;
      if (error) setHomeState({ status: 'error', message: error.message });
      else setHomeState({ status: 'ready', categories: (data ?? []).map((row) => ({ ...row, id: String(row.id) })) });
    };
    void fetchCategories().catch((cause: unknown) => {
      if (active) setHomeState({ status: 'error', message: cause instanceof Error ? cause.message : 'Could not load categories.' });
    });
    return () => { active = false; };
  }, []);

  const openCategory = (category: Category) => router.push({ pathname: '/category/[id]', params: { id: category.id } });
  const categories = homeState.status === 'ready' ? homeState.categories : [];
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.brandRow}><View style={styles.brandMark}><Text style={styles.brandMarkText}>C</Text></View><Text style={styles.brand}>CAMPUSSTORE</Text></View>
          <Text style={styles.tagline}>Ready for your next class?</Text>
          <View style={styles.locationRow}><Text style={styles.locationIcon}>⌖</Text><View><Text style={styles.locationTitle}>YOUR CAMPUS</Text><Text style={styles.locationSubtitle}>Student pickup, close to class</Text></View></View>
        </View>
        <View style={styles.searchSection}>
          <Text style={styles.searchLabel}>A LITTLE SOMETHING FOR TODAY</Text>
          <View style={styles.searchRow}>
            <TextInput style={styles.searchInput} placeholder="Search campus essentials" placeholderTextColor="#7A8980" value={searchQuery} onChangeText={setSearchQuery} returnKeyType="search" onSubmitEditing={Keyboard.dismiss} accessibilityLabel="Search campus essentials" />
            {searchQuery.length > 0 && <Pressable onPress={() => setSearchQuery('')} accessibilityRole="button" accessibilityLabel="Clear search" style={styles.clearButton}><Text style={styles.clearText}>×</Text></Pressable>}
          </View>
          {searchQuery.trim().length > 0 && <Text style={styles.preview}>Searching for: {searchQuery}</Text>}
        </View>
        <View style={styles.categorySection}>
          <Text style={styles.kicker}>FIND YOUR EVERYDAY</Text><Text style={styles.sectionTitle}>Shop by category</Text><Text style={styles.intro}>The little essentials that make campus life run smoothly.</Text>
          {homeState.status === 'loading' && <View style={styles.stateBox}><ActivityIndicator color="#1D6348" /><Text style={styles.stateText}>Loading campus categories…</Text></View>}
          {homeState.status === 'error' && <View style={styles.stateBox}><Text style={styles.stateTitle}>Catalogue unavailable</Text><Text style={styles.stateText}>{homeState.message}</Text></View>}
          {homeState.status === 'ready' && categories.length === 0 && <View style={styles.stateBox}><Text style={styles.stateTitle}>The shelves are waiting</Text><Text style={styles.stateText}>Campus essentials will appear here when the catalogue is ready.</Text></View>}
          {homeState.status === 'ready' && categories.length > 0 && <View style={styles.categoryGrid}>{categories.map((category) => <View key={category.id} style={styles.categoryCell}><CategoryCard category={category} onPress={openCategory} /></View>)}</View>}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F7F2' }, content: { flexGrow: 1, paddingBottom: 32 },
  header: { backgroundColor: '#173F30', paddingHorizontal: 22, paddingTop: 24, paddingBottom: 28, borderBottomLeftRadius: 26, borderBottomRightRadius: 26 },
  brandRow: { flexDirection: 'row', alignItems: 'center' }, brandMark: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#F5C36A', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  brandMarkText: { color: '#173F30', fontSize: 21, fontWeight: '900' }, brand: { color: '#FFFFFF', fontSize: 14, fontWeight: '900', letterSpacing: 1.2 }, tagline: { color: '#FFFFFF', fontSize: 30, fontWeight: '800', marginTop: 28 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20 }, locationIcon: { color: '#F5C36A', fontSize: 24 }, locationTitle: { color: '#F5C36A', fontSize: 10, letterSpacing: 1.2, fontWeight: '800' }, locationSubtitle: { color: '#D4DFD6', fontSize: 13, marginTop: 3 },
  searchSection: { paddingHorizontal: 22, paddingTop: 24 }, searchLabel: { color: '#668775', fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 9 },
  searchRow: { minHeight: 52, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E7E5DF', borderRadius: 14, paddingLeft: 15, paddingRight: 8, flexDirection: 'row', alignItems: 'center' }, searchInput: { flex: 1, fontSize: 15, color: '#20332B', paddingVertical: 12 },
  clearButton: { paddingHorizontal: 8, paddingVertical: 4 }, clearText: { color: '#547262', fontSize: 24 }, preview: { color: '#68766E', fontSize: 13, marginTop: 9 },
  categorySection: { paddingHorizontal: 22, paddingTop: 30 }, kicker: { color: '#668775', fontSize: 10, fontWeight: '900', letterSpacing: 1.4 }, sectionTitle: { color: '#20332B', fontSize: 24, fontWeight: '800', marginTop: 5 }, intro: { color: '#68766E', fontSize: 14, lineHeight: 21, marginTop: 8 },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 22, marginHorizontal: -6, marginTop: 20 }, categoryCell: { width: '33.3333%', paddingHorizontal: 6 }, stateBox: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 34 }, stateTitle: { color: '#20332B', fontSize: 17, fontWeight: '800', textAlign: 'center' }, stateText: { color: '#68766E', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 9 },
});
