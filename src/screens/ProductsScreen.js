import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { products, formatPrice } from '../data/products';

export default function ProductsScreen() {
  const { theme } = useTheme();
  const { addItem } = useCart();

  return (
    <FlatList
      style={{ backgroundColor: theme.bg }}
      contentContainerStyle={{ padding: 12 }}
      data={products}
      numColumns={2}
      keyExtractor={(p) => p.id}
      renderItem={({ item }) => (
        <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
          <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
          <Text style={[styles.desc, { color: theme.sub }]} numberOfLines={2}>{item.desc}</Text>
          <Text style={[styles.price, { color: theme.primary }]}>{formatPrice(item.price)}</Text>
          <TouchableOpacity style={[styles.btn, { backgroundColor: theme.primary }]} onPress={() => addItem(item)}>
            <Text style={styles.btnText}>Adicionar</Text>
          </TouchableOpacity>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, margin: 6, padding: 14, borderRadius: 16, borderWidth: 1 },
  emoji: { fontSize: 48, textAlign: 'center', marginBottom: 8 },
  name: { fontSize: 16, fontWeight: '700' },
  desc: { fontSize: 12, marginVertical: 4, minHeight: 30 },
  price: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  btn: { padding: 10, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '600' },
});
