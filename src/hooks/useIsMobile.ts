import { useSyncExternalStore } from 'react';

/* мобільна верстка */
// медіа-запит для визначення мобільного екрана (ширина до 768px включно)
export const MOBILE_QUERY = '(max-width: 768px)';

// хук повертає true для мобільних екранів і автоматично оновлюється при зміні розміру вікна
export function useIsMobile(): boolean {
  return useSyncExternalStore(
    // підписуємося на зміну стану matchMedia та повертаємо функцію відписки
    (cb) => {
      const m = window.matchMedia(MOBILE_QUERY);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    // поточне значення на клієнті (чи збігається ширина екрана з медіа-запитом)
    () => window.matchMedia(MOBILE_QUERY).matches,
    // резервне значення для серверного рендерингу (SSR), де window відсутній
    () => false
  );
}
