import { useSyncExternalStore } from 'react';

// ключ у localStorage для збереження вибору темної теми між перезавантаженнями сторінки
const KEY = 'theme-dark';

// безпечно читає початковий стан теми з localStorage (враховує можливі помилки доступу до сховища)
const read = (): boolean => {
  try {
    return localStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};

// зовнішній стан теми поза React-деревом і набір підписників, які оновляться при зміні
let dark = read();
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

// реєструє слухач оновлень і повертає функцію відписки
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

// перемикає тему, зберігає вибір у localStorage та сповіщає всі підписані компоненти
export const toggleTheme = () => {
  dark = !dark;
  try {
    localStorage.setItem(KEY, dark ? '1' : '0');
  } catch {
    /* ігнор */
  }
  emit();
};

/* синхронізація між вкладками */
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      dark = read();
      emit();
    }
  });
}

// хук для компонентів: повертає [чиУвімкненаТемнаТема, функціяПеремикання] через useSyncExternalStore
export function useTheme(): [boolean, () => void] {
  const d = useSyncExternalStore(subscribe, () => dark, () => false);
  return [d, toggleTheme];
}
