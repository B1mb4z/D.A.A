import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';

export default function CartScreen() {
  const { theme } = useTheme();
  const { items, total, addItem, decrease, removeItem, clear } = useCart();

  const checkout = () => {
    Alert.alert('Pedido realizado! 🎉', `Total: ${formatPrice(total)}`);
    clear();
  };

  if (!items.length)
    return (
      <View style={[styles.empty, { backgroundColor: theme.bg }]}>
        <Text style={{ fontSize: 48 }}>🛒</Text>
        <Text style={{ color: theme.sub, marginTop: 8 }}>Seu carrinho está vazio</Text>
      </View>
    );

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <FlatList
        contentContainerStyle={{ padding: 12 }}
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={[styles.row, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={{ fontSize: 32 }}>{item.emoji}</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={{ color: theme.text, fontWeight: '700' }}>{item.name}</Text>
              <Text style={{ color: theme.primary }}>{formatPrice(item.price * item.qty)}</Text>
            </View>
            <View style={styles.qty}>
              <TouchableOpacity onPress={() => decrease(item.id)}><Text style={[styles.qBtn, { color: theme.primary }]}>−</Text></TouchableOpacity>
              <Text style={{ color: theme.text, marginHorizontal: 8 }}>{item.qty}</Text>
              <TouchableOpacity onPress={() => addItem(item)}><Text style={[styles.qBtn, { color: theme.primary }]}>+</Text></TouchableOpacity>
            </View>
            <TouchableOpacity onPress={() => removeItem(item.id)}><Text style={{ marginLeft: 10, fontSize: 18 }}>🗑️</Text></TouchableOpacity>
          </View>
        )}
      />
      <View style={[styles.footer, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={{ color: theme.text, fontSize: 18, fontWeight: '700' }}>Total: {formatPrice(total)}</Text>
        <TouchableOpacity style={[styles.checkout, { backgroundColor: theme.primary }]} onPress={checkout}>
          <Text style={{ color: '#fff', fontWeight: '700' }}>Finalizar compra</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 14, borderWidth: 1, marginBottom: 10 },
  qty: { flexDirection: 'row', alignItems: 'center' },
  qBtn: { fontSize: 24, fontWeight: '700', paddingHorizontal: 6 },
  footer: { padding: 16, borderTopWidth: 1 },
  checkout: { padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
});
