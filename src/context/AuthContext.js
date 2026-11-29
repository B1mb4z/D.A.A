import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext();

// Autenticação simulada (local). Troque por sua API em login/register.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('@sessao').then((v) => {
      if (v) setUser(JSON.parse(v));
      setLoading(false);
    });
  }, []);

  const getUsers = async () => JSON.parse((await AsyncStorage.getItem('@usuarios')) || '[]');

  const login = async (email, senha) => {
    const users = await getUsers();
    const found = users.find((u) => u.email === email.toLowerCase() && u.senha === senha);
    if (!found) throw new Error('E-mail ou senha inválidos.');
    const sessao = { nome: found.nome, email: found.email };
    await AsyncStorage.setItem('@sessao', JSON.stringify(sessao));
    setUser(sessao);
  };

  const register = async (nome, email, senha) => {
    const users = await getUsers();
    if (users.find((u) => u.email === email.toLowerCase())) throw new Error('E-mail já cadastrado.');
    if (senha.length < 6) throw new Error('A senha deve ter ao menos 6 caracteres.');
    const novo = { nome, email: email.toLowerCase(), senha };
    await AsyncStorage.setItem('@usuarios', JSON.stringify([...users, novo]));
    return login(email, senha);
  };

  const logout = async () => {
    await AsyncStorage.removeItem('@sessao');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
