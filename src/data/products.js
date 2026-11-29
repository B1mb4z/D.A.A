export const products = [
  { id: '1', name: 'Fone Bluetooth', price: 199.9, emoji: '🎧', desc: 'Cancelamento de ruído e 30h de bateria.' },
  { id: '2', name: 'Smartwatch', price: 349.0, emoji: '⌚', desc: 'Monitor cardíaco e GPS integrado.' },
  { id: '3', name: 'Teclado Mecânico', price: 279.5, emoji: '⌨️', desc: 'Switches azuis com iluminação RGB.' },
  { id: '4', name: 'Mouse Gamer', price: 129.9, emoji: '🖱️', desc: '16000 DPI e 6 botões programáveis.' },
  { id: '5', name: 'Câmera Digital', price: 1499.0, emoji: '📷', desc: '24MP com gravação em 4K.' },
  { id: '6', name: 'Mochila Executiva', price: 159.0, emoji: '🎒', desc: 'Compartimento para notebook de 15".' },
];
export const formatPrice = (v) => `R$ ${v.toFixed(2).replace('.', ',')}`;
