import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen() {
  const { theme } = useTheme();
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!email || !senha || (isRegister && !nome)) return Alert.alert('Atenção', 'Preencha todos os campos.');
    setBusy(true);
    try {
      isRegister ? await register(nome, email, senha) : await login(email, senha);
    } catch (e) {
      Alert.alert('Erro', e.message);
    } finally {
      setBusy(false);
    }
  };

  const input = [styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }];

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={[styles.container, { backgroundColor: theme.bg }]}>
      <Text style={styles.logo}>🛍️</Text>
      <Text style={[styles.title, { color: theme.text }]}>{isRegister ? 'Criar conta' : 'Bem-vindo'}</Text>
      {isRegister && <TextInput style={input} placeholder="Nome" placeholderTextColor={theme.sub} value={nome} onChangeText={setNome} />}
      <TextInput style={input} placeholder="E-mail" placeholderTextColor={theme.sub} autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={input} placeholder="Senha" placeholderTextColor={theme.sub} secureTextEntry value={senha} onChangeText={setSenha} />
      <TouchableOpacity style={[styles.btn, { backgroundColor: theme.primary }]} onPress={submit} disabled={busy}>
        {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>{isRegister ? 'Cadastrar' : 'Entrar'}</Text>}
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setIsRegister(!isRegister)}>
        <Text style={{ color: theme.primary, marginTop: 16, textAlign: 'center' }}>
          {isRegister ? 'Já tenho conta' : 'Não tem conta? Cadastre-se'}
        </Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  logo: { fontSize: 56, textAlign: 'center' },
  title: { fontSize: 26, fontWeight: '700', textAlign: 'center', marginBottom: 24 },
  input: { borderWidth: 1, borderRadius: 12, padding: 14, marginBottom: 12, fontSize: 16 },
  btn: { padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 4 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
