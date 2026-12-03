# Loja Expo

## Como rodar
```bash
npm install
npx expo install --fix   # ajusta versões compatíveis com seu Expo
npx expo start
```
Abra no celular com o app **Expo Go** (QR code) ou use `a` (Android) / `i` (iOS).

## Estrutura
- `src/context/ThemeContext.js` – tema claro/noturno (persistido)
- `src/context/AuthContext.js` – login/cadastro/logout (simulado com AsyncStorage)
- `src/context/CartContext.js` – carrinho com useReducer
- `src/navigation/index.js` – abas: Produtos, Carrinho (com badge), Perfil
