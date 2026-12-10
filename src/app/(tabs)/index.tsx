import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import CategoryCard from '@/components/CategoryCard';
import type { Category } from '@/types/category';
import { supabase } from '../../../utils/supabase';

export default function HomeScreen() {
  const router = useRouter();
  const [categoryList, setCategoryList] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadCategories = async () => {
      if (!supabase) {
        setError('Supabase is not configured. Copy .env.example to .env and add your project URL and publishable key.');
        setLoading(false);
        return;
      }
      const { data, error: requestError } = await supabase
        .from('category')
        .select('id,name,image')
        .order('name');
      if (!active) return;
      if (requestError) setError(`Could not load categories: ${requestError.message}`);
      else setCategoryList((data ?? []).map((item) => ({ ...item, id: String(item.id) })));
      setLoading(false);
    };
    void loadCategories().catch((cause: unknown) => {
      if (active) {
        setError(cause instanceof Error ? cause.message : 'An unexpected catalogue error occurred.');
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  const openCategory = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.hero}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}><Text style={styles.brandMarkText}>C</Text></View>
            <Text style={styles.brand}>CAMPUS<Text style={styles.brandAccent}>STORE</Text></Text>
            <View style={styles.openPill}><View style={styles.openDot} /><Text style={styles.openText}>ON CAMPUS</Text></View>
          </View>
          <Text style={styles.headline}>Ready for your{ '\n' }next class?</Text>
          <Text style={styles.subhead}>Little things that make campus feel like yours.</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationPin}>⌖</Text>
            <Text style={styles.locationText}>YOUR CAMPUS · STUDENT PICKUP</Text>
          </View>
          <View style={styles.searchBox}>
            <Text style={styles.searchGlyph}>⌕</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="What do you need for class?"
              placeholderTextColor="#829188"
              value={searchQuery}
              onChangeText={setSearchQuery}
              returnKeyType="search"
              autoCapitalize="none"
              accessibilityLabel="Search campus essentials"
              onSubmitEditing={Keyboard.dismiss}
            />
            {searchQuery.length > 0 && (
              <Pressable onPress={() => setSearchQuery('')} accessibilityRole="button" accessibilityLabel="Clear search" style={styles.clearButton}>
                <Text style={styles.clearText}>×</Text>
              </Pressable>
            )}
          </View>
          {searchQuery.trim().length > 0 && <Text style={styles.preview}>Searching for: {searchQuery}</Text>}
        </View>

        <View style={styles.sectionHeadingRow}>
          <View>
            <Text style={styles.kicker}>FIND YOUR EVERYDAY</Text>
            <Text style={styles.sectionTitle}>Shop by category</Text>
          </View>
          <Text style={styles.sparkle}>✳</Text>
        </View>

        {loading && (
          <View style={styles.stateBox}><ActivityIndicator color="#1D6348" /><Text style={styles.stateText}>Loading campus categories…</Text></View>
        )}
        {!loading && !!error && (
          <View style={styles.stateBox}><Text style={styles.stateIcon}>!</Text><Text style={styles.stateTitle}>Catalogue unavailable</Text><Text style={styles.stateText}>{error}</Text></View>
        )}
        {!loading && !error && categoryList.length === 0 && (
          <View style={styles.stateBox}><Text style={styles.stateIcon}>✦</Text><Text style={styles.stateTitle}>The shelves are waiting</Text><Text style={styles.stateText}>Campus essentials will appear here when the catalogue is ready.</Text></View>
        )}
        {!loading && !error && categoryList.length > 0 && (
          <View style={styles.categoryGrid}>
            {categoryList.map((category) => (
              <View key={category.id} style={styles.categoryCell}>
                <CategoryCard category={category} onPress={openCategory} />
              </View>
            ))}
          </View>
        )}
        <View style={styles.footer}><Text style={styles.footerStar}>✳</Text><Text style={styles.footerText}>Made for the in-between moments.</Text></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F8F7F2' },
  content: { paddingBottom: 34 },
  hero: { backgroundColor: '#173F30', paddingHorizontal: 22, paddingTop: 18, paddingBottom: 26, borderBottomLeftRadius: 26, borderBottomRightRadius: 26 },
  brandRow: { flexDirection: 'row', alignItems: 'center' },
  brandMark: { width: 34, height: 34, borderRadius: 11, backgroundColor: '#F5C36A', alignItems: 'center', justifyContent: 'center', marginRight: 9 },
  brandMarkText: { color: '#173F30', fontSize: 21, fontWeight: '900' },
  brand: { fontSize: 13, fontWeight: '900', letterSpacing: 1.2, color: '#FFFFFF' },
  brandAccent: { color: '#F5C36A' },
  openPill: { marginLeft: 'auto', borderColor: '#779A83', borderWidth: 1, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 6, flexDirection: 'row', alignItems: 'center', gap: 6 },
  openDot: { width: 6, height: 6, borderRadius: 4, backgroundColor: '#F5C36A' },
  openText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.8, color: '#E4ECE5' },
  headline: { marginTop: 27, color: '#FFFFFF', fontSize: 33, lineHeight: 38, fontWeight: '800', letterSpacing: -0.5 },
  subhead: { marginTop: 9, color: '#C6D4CA', fontSize: 14, lineHeight: 21 },
  locationRow: { marginTop: 18, flexDirection: 'row', alignItems: 'center', gap: 7 },
  locationPin: { color: '#F5C36A', fontSize: 17 },
  locationText: { color: '#D4DFD6', fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  searchBox: { marginTop: 20, minHeight: 54, borderRadius: 14, paddingHorizontal: 15, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF' },
  searchGlyph: { fontSize: 25, color: '#547262', marginRight: 10 },
  searchInput: { flex: 1, minWidth: 0, fontSize: 14, color: '#20332B', paddingVertical: 11 },
  clearButton: { padding: 5 },
  clearText: { color: '#64766B', fontSize: 24 },
  preview: { color: '#E3EBDD', fontSize: 13, marginTop: 10 },
  sectionHeadingRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingHorizontal: 22, paddingTop: 25, paddingBottom: 16 },
  kicker: { color: '#668775', fontSize: 9, fontWeight: '900', letterSpacing: 1.5 },
  sectionTitle: { color: '#20332B', fontSize: 23, fontWeight: '800', marginTop: 4 },
  sparkle: { color: '#D99654', fontSize: 24, marginBottom: 2 },
  categoryGrid: { paddingHorizontal: 16, flexDirection: 'row', flexWrap: 'wrap', rowGap: 22 },
  categoryCell: { width: '33.3333%', paddingHorizontal: 6 },
  stateBox: { alignItems: 'center', paddingHorizontal: 26, paddingVertical: 35 },
  stateIcon: { color: '#D99654', fontSize: 25, fontWeight: '800', marginBottom: 7 },
  stateTitle: { color: '#20332B', fontSize: 17, fontWeight: '800', textAlign: 'center' },
  stateText: { color: '#728078', textAlign: 'center', fontSize: 13, lineHeight: 20, marginTop: 9 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 30 },
  footerStar: { color: '#D99654', fontSize: 16 },
  footerText: { color: '#829188', fontSize: 12 },
});
