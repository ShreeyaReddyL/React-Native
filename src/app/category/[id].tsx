import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Stack, useLocalSearchParams } from 'expo-router';

import ProductCard from '@/components/ProductCard';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';
import { supabase } from '../../../utils/supabase';

type GridItem = { key: string; product: Product | null };
type CategoryLoadState =
  | { id: string; status: 'loading' }
  | { id: string; status: 'error'; message: string }
  | { id: string; status: 'not-found' }
  | { id: string; status: 'ready'; category: Category; products: Product[] };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [loadState, setLoadState] = useState<CategoryLoadState>({ id: '', status: 'loading' });
  const state = loadState.id === id ? loadState : { id, status: 'loading' as const };

  useEffect(() => {
    let active = true;

    const loadCategory = async () => {
      // Defer the missing-configuration result until after the effect body.
      await Promise.resolve();
      if (!supabase) {
        if (active) setLoadState({ id, status: 'error', message: 'Supabase is not configured. Copy .env.example to .env and add your project URL and publishable key.' });
        return;
      }

      const [categoryResult, productsResult] = await Promise.all([
        supabase.from('category').select('id,name,image').eq('id', id).maybeSingle(),
        supabase.from('products').select('id,name,image,category_id,quantity,price').eq('category_id', id).order('name'),
      ]);
      if (!active) return;
      if (categoryResult.error) {
        setLoadState({ id, status: 'error', message: `Could not load this category: ${categoryResult.error.message}` });
      } else if (productsResult.error) {
        setLoadState({ id, status: 'error', message: `Could not load products: ${productsResult.error.message}` });
      } else if (!categoryResult.data) {
        setLoadState({ id, status: 'not-found' });
      } else {
        const category: Category = { ...categoryResult.data, id: String(categoryResult.data.id) };
        const products: Product[] = (productsResult.data ?? []).map((item) => ({
          ...item,
          id: String(item.id),
          category_id: String(item.category_id),
          price: Number(item.price),
        }));
        setLoadState({ id, status: 'ready', category, products });
      }
    };

    void loadCategory().catch((cause: unknown) => {
      if (active) setLoadState({
        id,
        status: 'error',
        message: cause instanceof Error ? cause.message : 'An unexpected catalogue error occurred.',
      });
    });

    return () => { active = false; };
  }, [id]);

  const category = state.status === 'ready' ? state.category : null;
  const categoryProducts = state.status === 'ready' ? state.products : [];
  const gridItems: GridItem[] = categoryProducts.map((product) => ({ key: product.id, product }));
  if (gridItems.length % 2 === 1) gridItems.push({ key: 'layout-only-empty-cell', product: null });

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {state.status === 'loading' ? (
        <Text style={styles.stateText}>Loading campus essentials…</Text>
      ) : state.status === 'error' ? (
        <View style={styles.stateBox}>
          <Text style={styles.stateTitle}>Catalogue unavailable</Text>
          <Text style={styles.stateText}>{state.message}</Text>
        </View>
      ) : state.status === 'not-found' ? (
        <View style={styles.stateBox}>
          <Text style={styles.stateTitle}>Category not found</Text>
          <Text style={styles.stateText}>There is no campus category with ID “{id ?? 'unknown'}”.</Text>
        </View>
      ) : (
        <FlatList
          data={gridItems}
          keyExtractor={(item) => item.key}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={(
            <View style={styles.header}>
              <Text style={styles.eyebrow}>CAMPUSSTORE COLLECTION</Text>
              <Text style={styles.heading}>{state.category.name}</Text>
              <Text style={styles.description}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'essential' : 'essentials'} for campus life
              </Text>
            </View>
          )}
          renderItem={({ item }) => (
            <View style={styles.productWrapper}>
              {item.product ? <ProductCard product={item.product} /> : <View accessibilityElementsHidden />}
            </View>
          )}
          ListEmptyComponent={(
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>✦</Text>
              <Text style={styles.emptyTitle}>A little room on the shelf</Text>
              <Text style={styles.emptyText}>This category is ready for new campus essentials.</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F2' },
  listContent: { paddingHorizontal: 18, paddingTop: 18, paddingBottom: 32, flexGrow: 1 },
  header: { marginBottom: 20 },
  eyebrow: { fontSize: 11, fontWeight: '800', letterSpacing: 1.4, color: '#5A876E', marginBottom: 8 },
  heading: { fontSize: 27, fontWeight: '800', color: '#20332B' },
  description: { marginTop: 6, fontSize: 14, color: '#68766E' },
  row: { gap: 12, marginBottom: 12, alignItems: 'stretch' },
  productWrapper: { flex: 1, minWidth: 0 },
  emptyBox: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 54, paddingHorizontal: 24 },
  emptyIcon: { fontSize: 32, color: '#D99654', marginBottom: 10 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#20332B', marginBottom: 6 },
  emptyText: { color: '#68766E', textAlign: 'center', fontSize: 15, lineHeight: 23, marginTop: 5 },
  stateBox: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  stateTitle: { fontSize: 21, fontWeight: '800', color: '#20332B', textAlign: 'center', marginBottom: 8 },
  stateText: { color: '#68766E', textAlign: 'center', fontSize: 15, lineHeight: 23, paddingHorizontal: 12, paddingTop: 36 },
});
