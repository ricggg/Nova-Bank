export const chase = {
  blue: '#0060f0',
  darkBlue: '#003087',
  deepNavy: '#0a1628',
  navyBlue: '#1a2234',
  lightBlue: '#e9f2ff',
  ultraLight: '#f5f9ff',
  white: '#ffffff',
  bg: '#f5f6f8',
  text: '#1a1a2e',
  textSecondary: '#5a6577',
  textMuted: '#8d97a5',
  border: '#e3e7ed',
  borderLight: '#eef1f5',
  green: '#008738',
  greenLight: '#eaf7ef',
  red: '#cf1322',
  redLight: '#fff1f0',
  orange: '#d4760a',
  orangeLight: '#fff8ed',
  purple: '#6b4fbb',
  purpleLight: '#f0eeff',
};

export function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}