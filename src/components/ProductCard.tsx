import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageFrame}><Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" accessibilityLabel={product.name} /></View>
      <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <View style={styles.bottomRow}>
        <Text style={styles.price}>₹{product.price}</Text>
        <Pressable style={styles.button} onPress={() => onAdd(product)} accessibilityRole="button" accessibilityLabel={`Add ${product.name}`}>
          <Text style={styles.buttonText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, padding: 12, borderWidth: 1, borderColor: '#E7E5DF', borderRadius: 15, backgroundColor: '#FFFFFF' },
  imageFrame: { width: '100%', aspectRatio: 1, borderRadius: 11, backgroundColor: '#F2F0E9', overflow: 'hidden', marginBottom: 10 },
  image: { width: '100%', height: '100%' }, name: { minHeight: 40, color: '#20332B', fontSize: 15, lineHeight: 20, fontWeight: '700' },
  quantity: { color: '#68766E', fontSize: 12, marginTop: 4, marginBottom: 12 }, bottomRow: { marginTop: 'auto', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 6 },
  price: { color: '#20332B', fontSize: 15, fontWeight: '800' }, button: { backgroundColor: '#1D6348', borderRadius: 9, paddingHorizontal: 13, paddingVertical: 8 }, buttonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
});
