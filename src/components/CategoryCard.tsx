import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}
    >
      <View style={styles.imageFrame}>
        <Image source={{ uri: category.image }} style={styles.image} resizeMode="cover" accessibilityLabel={category.name} />
      </View>
      <Text style={styles.name} numberOfLines={2}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', alignItems: 'center' },
  imageFrame: { width: '100%', aspectRatio: 1, borderRadius: 14, backgroundColor: '#E7E5DF', overflow: 'hidden' },
  image: { width: '100%', height: '100%' },
  name: { color: '#20332B', fontSize: 13, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  pressed: { opacity: 0.72 },
});
