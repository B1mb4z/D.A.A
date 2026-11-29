import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const light = { dark: false, bg: '#f5f5f7', card: '#ffffff', text: '#111111', sub: '#666666', primary: '#6c47ff', border: '#e2e2e8' };
const dark = { dark: true, bg: '#0f0f14', card: '#1b1b24', text: '#f2f2f5', sub: '#9a9aa8', primary: '#9b83ff', border: '#2c2c38' };

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('@tema').then((v) => v !== null && setIsDark(v === 'dark'));
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      AsyncStorage.setItem('@tema', prev ? 'light' : 'dark');
      return !prev;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme: isDark ? dark : light, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
