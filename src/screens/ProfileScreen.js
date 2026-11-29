import React from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { theme, isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={{ fontSize: 64, textAlign: 'center' }}>👤</Text>
      <Text style={[styles.name, { color: theme.text }]}>{user?.nome}</Text>
      <Text style={[styles.email, { color: theme.sub }]}>{user?.email}</Text>

      <View style={[styles.row, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={{ color: theme.text, fontSize: 16 }}>🌙 Tema noturno</Text>
        <Switch value={isDark} onValueChange={toggleTheme} trackColor={{ true: theme.primary }} />
      </View>

      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={{ color: '#fff', fontWeight: '700' }}>Sair</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24 },
  name: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginTop: 8 },
  email: { textAlign: 'center', marginBottom: 24 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderRadius: 14, borderWidth: 1 },
  logout: { backgroundColor: '#e5484d', padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 24 },
});
