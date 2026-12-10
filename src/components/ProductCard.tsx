import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const showComingSoon = () => {
    Alert.alert('Coming soon', `${product.name} can be added when the campus shop is ready.`);
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="cover"
          accessibilityLabel={product.name}
        />
      </View>
      <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <View style={styles.bottomRow}>
        <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>
        <Pressable
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          onPress={showComingSoon}
          accessibilityRole="button"
          accessibilityLabel={`Add ${product.name}`}
        >
          <Text style={styles.addButtonText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E7E5DF',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 11,
    backgroundColor: '#F2F0E9',
    overflow: 'hidden',
    marginBottom: 10,
  },
  image: { width: '100%', height: '100%' },
  name: { fontSize: 15, lineHeight: 20, fontWeight: '700', color: '#20332B', minHeight: 40 },
  quantity: { fontSize: 12, color: '#68766E', marginTop: 4, marginBottom: 12 },
  bottomRow: { marginTop: 'auto', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  price: { fontSize: 15, fontWeight: '800', color: '#20332B' },
  addButton: { borderRadius: 9, paddingHorizontal: 13, paddingVertical: 8, backgroundColor: '#1D6348' },
  addButtonText: { fontSize: 12, fontWeight: '800', color: '#FFFFFF', letterSpacing: 0.5 },
  pressed: { opacity: 0.75 },
});
