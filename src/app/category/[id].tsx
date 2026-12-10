import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);
  const handleAdd = (product: Product) => Alert.alert('Coming soon', `${product.name} can be added when the campus shop is ready.`);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.subtitle}>{categoryProducts.length} campus essentials</Text>
          {categoryProducts.length === 0 ? <Text style={styles.empty}>No products in this category yet.</Text> : (
            <View style={styles.grid}>{categoryProducts.map((product) => <View key={product.id} style={styles.cell}><ProductCard product={product} onAdd={handleAdd} /></View>)}</View>
          )}
        </ScrollView>
      ) : (
        <View style={styles.notFound}><Text style={styles.title}>Category not found</Text><Text style={styles.subtitle}>No category exists for ID {id ?? 'unknown'}.</Text></View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#F8F7F2' }, content: { paddingHorizontal: 18, paddingVertical: 22 }, title: { color: '#20332B', fontSize: 25, fontWeight: '800' }, subtitle: { color: '#68766E', fontSize: 14, marginTop: 6 }, grid: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12, columnGap: 12, marginTop: 20 }, cell: { width: '48%' }, empty: { color: '#68766E', fontSize: 15, marginTop: 28 }, notFound: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 } });
