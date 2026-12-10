import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <View style={styles.content}><Text style={styles.title}>{category.name}</Text><Text style={styles.message}>Products are coming next.</Text></View>
      ) : (
        <View style={styles.content}><Text style={styles.title}>Category not found</Text><Text style={styles.message}>No category exists for ID {id ?? 'unknown'}.</Text></View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#F8F7F2' }, content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }, title: { color: '#20332B', fontSize: 24, fontWeight: '800' }, message: { color: '#68766E', fontSize: 15, marginTop: 10 } });
