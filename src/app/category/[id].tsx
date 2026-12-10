import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

type GridItem = { key: string; product: Product | null };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);
  const handleAdd = (product: Product) => Alert.alert('Coming soon', `${product.name} can be added when the campus shop is ready.`);
  const gridItems: GridItem[] = categoryProducts.map((product) => ({ key: product.id, product }));
  if (gridItems.length % 2 === 1) gridItems.push({ key: 'layout-only-empty-cell', product: null });

  return (
    <SafeAreaView style={styles.container} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <FlatList
          data={gridItems}
          renderItem={({ item }) => <View style={styles.cell}>{item.product && <ProductCard product={item.product} onAdd={handleAdd} />}</View>}
          keyExtractor={(item) => item.key}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={<View style={styles.header}><Text style={styles.eyebrow}>CAMPUSSTORE COLLECTION</Text><Text style={styles.title}>{category.name}</Text><Text style={styles.subtitle}>{categoryProducts.length} {categoryProducts.length === 1 ? 'essential' : 'essentials'} for campus life</Text></View>}
          ListEmptyComponent={<View style={styles.emptyBox}><Text style={styles.emptyIcon}>✦</Text><Text style={styles.emptyTitle}>A little room on the shelf</Text><Text style={styles.emptyText}>This category is ready for new campus essentials.</Text></View>}
        />
      ) : (
        <View style={styles.notFound}><Text style={styles.title}>Category not found</Text><Text style={styles.subtitle}>No category exists for ID {id ?? 'unknown'}.</Text></View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7F2' }, listContent: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 30, flexGrow: 1 },
  header: { marginBottom: 20 }, eyebrow: { color: '#5A876E', fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 8 },
  title: { color: '#20332B', fontSize: 26, fontWeight: '800' }, subtitle: { color: '#68766E', fontSize: 14, marginTop: 6 },
  row: { gap: 12, marginBottom: 12, alignItems: 'stretch' }, cell: { flex: 1, minWidth: 0 },
  emptyBox: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 54, paddingHorizontal: 24 }, emptyIcon: { color: '#D99654', fontSize: 32, marginBottom: 10 },
  emptyTitle: { color: '#20332B', fontSize: 18, fontWeight: '800', marginBottom: 6 }, emptyText: { color: '#68766E', fontSize: 14, textAlign: 'center', lineHeight: 21 },
  notFound: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
});
