import { StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
  return <View style={styles.container}><Text style={styles.title}>Explore CampusStore</Text><Text style={styles.copy}>Campus essentials for the moments between classes.</Text></View>;
}

const styles = StyleSheet.create({ container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#F8F7F2' }, title: { fontSize: 23, color: '#20332B', fontWeight: '800' }, copy: { fontSize: 14, color: '#68766E', textAlign: 'center', marginTop: 10 } });
