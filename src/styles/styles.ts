import React from 'react';
import { useTheme } from '../styles/theme';

// основна колірна палітра застосунку для світлої та темної тем
export const GREEN = '#108B6B';
export const DARK = '#094036';
export const MINT = '#ECFDF5';
export const NIGHT = '#06231C';

// константи підключених шрифтів
export const UNBOUNDED = "'Unbounded', sans-serif";
export const ONEST = "'Onest', 'Manrope', system-ui, sans-serif";
export const OPEN_SANS = "'Open Sans', system-ui, sans-serif";

// хелпер для отримання поточного стану темної теми
export const useDark = () => useTheme()[0];

/* базові стилі тексту */
export const hStyle: React.CSSProperties = {
  margin: 0,
  fontFamily: UNBOUNDED,
  fontWeight: 700,
  fontSize: 20,
  lineHeight: 1.3,
};

export const pStyle: React.CSSProperties = {
  margin: 0,
  fontFamily: ONEST,
  fontWeight: 400,
  fontSize: 16,
  lineHeight: 1.5,
};

export const smallUnb: React.CSSProperties = {
  fontFamily: UNBOUNDED,
  fontWeight: 400,
  fontSize: 14,
  lineHeight: 1.5,
};

/* базовий стиль текстового поля вводу */
export const inputStyle: React.CSSProperties = {
  boxSizing: 'border-box',
  width: '100%',
  height: 48,
  borderRadius: 9999,
  border: 0,
  outline: 'none',
  backgroundColor: MINT,
  color: DARK,
  padding: '0 20px',
  fontFamily: UNBOUNDED,
  fontWeight: 400,
  fontSize: 16,
};
