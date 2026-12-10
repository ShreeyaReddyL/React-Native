import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/components/ProductCard';
import type { Category } from '@/types/category';
import { products, type Product } from '@/data/products';
import { supabase } from '../../../utils/supabase';

type CategoryState = { id: string; status: 'loading' } | { id: string; status: 'error'; message: string } | { id: string; status: 'not-found' } | { id: string; status: 'ready'; category: Category; products: Product[] };
const productCategoryByName: Record<string, string> = {
  Stationery: 'stationery',
  'Study Gear': 'study-gear',
  'Campus Snacks': 'campus-snacks',
  'Bottles & Mugs': 'drinkware',
  'Room Essentials': 'room-essentials',
};

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [loadState, setLoadState] = useState<CategoryState>({ id: '', status: 'loading' });
  const state = loadState.id === id ? loadState : { id, status: 'loading' as const };

  useEffect(() => {
    let active = true;
    const loadCategory = async () => {
      await Promise.resolve();
      if (!supabase) {
        if (active) setLoadState({ id, status: 'error', message: 'Supabase is not configured. Set the environment values in .env.' });
        return;
      }
      const { data, error } = await supabase.from('category').select('id,name,image').eq('id', id).maybeSingle();
      if (!active) return;
      if (error) setLoadState({ id, status: 'error', message: error.message });
      else if (!data) setLoadState({ id, status: 'not-found' });
      else {
        const category = { ...data, id: String(data.id) };
        const categoryKey = productCategoryByName[category.name] ?? '';
        const categoryProducts = products.filter((product) => product.categoryId === categoryKey);
        setLoadState({ id, status: 'ready', category, products: categoryProducts });
      }
    };
    void loadCategory().catch((cause: unknown) => {
      if (active) setLoadState({ id, status: 'error', message: cause instanceof Error ? cause.message : 'Could not load the category.' });
    });
    return () => { active = false; };
  }, [id]);

  const category = state.status === 'ready' ? state.category : null;
  const categoryProducts = state.status === 'ready' ? state.products : [];
  const handleAdd = (product: Product) => Alert.alert('Coming soon', `${product.name} can be added when the campus shop is ready.`);
  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {state.status === 'loading' ? <Text style={styles.stateText}>Loading category…</Text> : state.status === 'error' ? <View style={styles.center}><Text style={styles.title}>Catalogue unavailable</Text><Text style={styles.stateText}>{state.message}</Text></View> : state.status === 'not-found' ? <View style={styles.center}><Text style={styles.title}>Category not found</Text><Text style={styles.stateText}>No category exists for ID {id ?? 'unknown'}.</Text></View> : (
        <FlatList
          data={categoryProducts}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={<View style={styles.header}><Text style={styles.title}>{state.category.name}</Text><Text style={styles.stateText}>{categoryProducts.length} campus essentials · temporary local products</Text></View>}
          renderItem={({ item }) => <View style={styles.cell}><ProductCard product={item} onAdd={handleAdd} /></View>}
          ListEmptyComponent={<Text style={styles.stateText}>No products in this category yet.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#F8F7F2' }, listContent: { paddingHorizontal: 18, paddingVertical: 20, flexGrow: 1 }, header: { marginBottom: 18 }, title: { color: '#20332B', fontSize: 24, fontWeight: '800', textAlign: 'center' }, stateText: { color: '#68766E', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 8 }, center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }, row: { gap: 12, marginBottom: 12 }, cell: { flex: 1, minWidth: 0 } });
