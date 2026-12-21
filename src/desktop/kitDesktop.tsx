/* oxlint-disable react/only-export-components */
import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from '../styles/theme';
import { useDesktopReveal } from '../hooks/useDesktopReveal';
import { validateRegistration } from '../api/api';
import { GREEN, DARK, MINT, NIGHT, UNBOUNDED, ONEST, OPEN_SANS } from '../styles/styles';
import cat from "../assets/cat-exclamation.png";

export { GREEN, DARK, MINT, NIGHT, UNBOUNDED, ONEST, OPEN_SANS };

// переводить розміри з макета (1440px) у vw та масштабує шрифти
export const u = (n: number) => `${((n / 1440) * 100).toFixed(4)}vw`;
export const f = (n: number) => u(n * 0.9);
export const abs = (x: number, y: number): React.CSSProperties => ({ position: 'absolute', left: u(x), top: u(y) });

// підключає потрібні шрифти google fonts
const fonts = (weights: string) => `@import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;500;700&family=Open+Sans:wght@700&family=Unbounded:wght@${weights}&display=swap');`;

// базові стилі заголовків і основного тексту
export const titleBold: React.CSSProperties = { margin: 0, fontFamily: UNBOUNDED, fontWeight: 700, fontSize: f(32), lineHeight: u(40) };
export const titleMedium: React.CSSProperties = { ...titleBold, fontWeight: 500, lineHeight: u(41) };
export const bodyStyle: React.CSSProperties = { fontFamily: ONEST, fontWeight: 400, fontSize: f(24), lineHeight: u(29) };

export const Line = ({ children }: { children: React.ReactNode }) => (
  <span style={{ display: 'block', whiteSpace: 'nowrap' }}>{children}</span>
);
export const B = ({ children }: { children: React.ReactNode }) => <b style={{ fontWeight: 700 }}>{children}</b>;

// базова обгортка десктопної сторінки з перемикачем теми та контейнером контенту
export function DPage({
  children,
  height,
  compact,
  decoration,
  overlay,
  regular,
}: {
  children: React.ReactNode;
  height?: number; // фіксована висота в одиницях макета (якщо не задано — тягнеться по контенту)
  compact?: boolean; // зменшений верхній відступ під перемикач теми
  decoration?: React.ReactNode;
  overlay?: React.ReactNode;
  regular?: boolean; // підключає звичайне накреслення unbounded (400)
}) {
  const revealRef = useDesktopReveal<HTMLElement>();
  const [dark, toggleDark] = useTheme();
  const layout: React.CSSProperties =
    height !== undefined
      ? { height: u(height) }
      : { display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: u(40), paddingBottom: u(90) };

  return (
    <div style={{ position: 'relative', backgroundColor: GREEN, minHeight: compact ? undefined : '100vh', overflowX: 'hidden', display: 'flex', flexDirection: 'column', flex: '1 0 auto' }}>
      <style>{fonts(regular ? '400;500;700' : '500;700')}</style>
      {decoration}

      {/* верхня панель з перемикачем темної теми */}
      <div style={{ position: 'relative', height: u(compact ? 88 : 122) }}>
        <div
          style={{
            position: 'absolute',
            top: u(compact ? 24 : 40),
            left: 0,
            right: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: u(14),
            transform: `translateX(${u(-1.5)})`,
          }}
        >
          <span style={{ fontFamily: OPEN_SANS, fontWeight: 700, fontSize: u(20), lineHeight: 1, color: MINT, whiteSpace: 'nowrap' }}>
            Темна тема
          </span>
          <button
            onClick={() => toggleDark()}
            role="switch"
            aria-checked={dark}
            aria-label="Темна тема"
            style={{ position: 'relative', width: u(119), height: u(42), borderRadius: 9999, backgroundColor: MINT, border: 0, padding: 0, cursor: 'pointer', flexShrink: 0 }}
          >
            <span
              style={{
                position: 'absolute',
                top: u(5.5),
                left: u(dark ? 119 - 8 - 54 : 8),
                width: u(54),
                height: u(31),
                borderRadius: 9999,
                backgroundColor: DARK,
                transition: 'left 220ms cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
          </button>
        </div>
      </div>

      {/* основна картка сторінки */}
      <main
        ref={revealRef}
        style={{
          position: 'relative',
          width: '100%',
          flexGrow: 1, // розтягуємо картку до низу екрана, щоб під короткими сторінками не було світлої смуги
          backgroundColor: dark ? NIGHT : MINT,
          color: dark ? MINT : DARK,
          borderTopLeftRadius: u(70),
          borderTopRightRadius: u(70),
          overflow: 'hidden',
          transition: 'background-color 220ms ease, color 220ms ease',
          ...layout,
        }}
      >
        {children}
      </main>
      {overlay}
    </div>
  );
}

// фіксований заголовок-плашка для сторінок із абсолютним позиціонуванням
export function SectionPill({ x, y, children }: { x: number; y: number; children: React.ReactNode }) {
  return (
    <h2
      style={{
        ...abs(x, y),
        width: u(1057),
        height: u(82),
        margin: 0,
        borderRadius: 9999,
        backgroundColor: GREEN,
        color: MINT,
        fontFamily: UNBOUNDED,
        fontWeight: 700,
        fontSize: f(48),
        lineHeight: 1,
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </h2>
  );
}

// плашка заголовка в потоці верстки
export function TitlePill({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ margin: 0, backgroundColor: GREEN, color: MINT, borderRadius: 9999, padding: `${u(18)} ${u(60)}`, fontFamily: UNBOUNDED, fontWeight: 700, fontSize: f(34), lineHeight: u(56), textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
      {children}
    </h2>
  );
}

// фото або картка в зеленій рамці з опціональним зовнішнім посиланням
export function Frame({
  src, alt, x, y, w = 448, h = 336, border = 10, radius = u(76), href,
}: {
  src: string; alt: string; x: number; y: number; w?: number; h?: number; border?: number; radius?: string; href?: string;
}) {
  const img = <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />;
  return (
    <div style={{ ...abs(x, y), width: u(w), height: u(h), boxSizing: 'border-box', border: `${u(border)} solid ${GREEN}`, borderRadius: radius, overflow: 'hidden', backgroundColor: '#FFFFFF' }}>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" style={{ display: 'block', width: '100%', height: '100%' }}>{img}</a>
      ) : (
        img
      )}
    </div>
  );
}

// декоративний овал із фото та зеленим акцентом позаду
export function OvalPhoto({
  src, alt, x, y, greenW, photoW, h = 424, photoAlign, hideBroken,
}: {
  src: string; alt: string; x: number; y: number; greenW: number; photoW: number; h?: number; photoAlign: 'left' | 'right'; hideBroken?: boolean;
}) {
  return (
    <div style={{ ...abs(x, y), width: u(greenW), height: u(h) }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', backgroundColor: GREEN }} />
      <div style={{ position: 'absolute', top: 0, height: u(h), width: u(photoW), [photoAlign]: 0, borderRadius: '50%', overflow: 'hidden' }}>
        <img src={src} alt={alt} onError={hideBroken ? (e) => { e.currentTarget.style.visibility = 'hidden'; } : undefined} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    </div>
  );
}

// фонове зображення з плавним градієнтним затуханням униз
export function Hero({ src, top, height = 475 }: { src: string; top: number; height?: number }) {
  const mask = 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 35%, #000 85%)';
  return (
    <div style={{ ...abs(0, top), width: '100%', height: u(height) }}>
      <img src={src} alt="" aria-hidden="true" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', WebkitMaskImage: mask, maskImage: mask }} />
    </div>
  );
}

// кнопка-пігулка для дій на сторінці
export function PillButton({ x, y, w = 281, onClick, children }: { x: number; y: number; w?: number; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} style={{ ...abs(x, y), width: u(w), height: u(70), borderRadius: 9999, backgroundColor: DARK, color: MINT, border: 0, cursor: 'pointer', fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(24), whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </button>
  );
}

// текст помилки валідації під полем вводу
export const ErrorText = ({ children }: { children?: React.ReactNode }) =>
  children ? <span style={{ color: '#FCA5A5', fontSize: f(16), fontFamily: ONEST }}>{children}</span> : null;

// текстове поле форми з підписом
export function Field({
  label, value, onChange, type = 'text', disabled, placeholder,
}: {
  label: string; value: string; onChange: (v: string) => void; type?: string; disabled?: boolean; placeholder?: string;
}) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: u(12) }}>
      <span style={{ fontFamily: UNBOUNDED, fontSize: f(22), lineHeight: u(30) }}>{label}</span>
      <input
        type={type}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{ boxSizing: 'border-box', width: '100%', height: u(44), borderRadius: 9999, border: 0, outline: 'none', backgroundColor: MINT, color: DARK, padding: `0 ${u(32)}`, fontFamily: UNBOUNDED, fontSize: f(22), cursor: disabled ? 'not-allowed' : 'text' }}
      />
    </label>
  );
}

// радіокнопка для вибору варіанта відповіді
export function Radio({ checked, onClick, label, size = 44 }: { checked: boolean; onClick: () => void; label: string; size?: number }) {
  return (
    <button type="button" role="radio" aria-checked={checked} aria-label={label} onClick={onClick} style={{ width: u(size), height: u(size), flexShrink: 0, padding: 0, border: 0, borderRadius: '50%', backgroundColor: MINT, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {checked && <span style={{ width: '45%', height: '45%', borderRadius: '50%', backgroundColor: GREEN }} />}
    </button>
  );
}

// універсальне модальне вікно, рендериться через portal у document.body
export function Modal({
  title, thanks, sent, onClose, children, scroll, wrap, thanksBg = DARK, top,
}: {
  title: string; thanks: string; sent: boolean; onClose: () => void; children: React.ReactNode;
  scroll?: boolean; // дозволяє прокручувати оверлей при довгому вмісті
  wrap?: boolean; // дозволяє переносити заголовок модалки на кілька рядків
  thanksBg?: string; // колір плашки подяки після відправки
  top?: boolean; // вирівнює вікно ближче до верхнього краю екрана
}) {
  // закриття модального вікна по клавіші escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const plate: React.CSSProperties = { margin: 0, width: '100%', boxSizing: 'border-box', color: MINT, textAlign: 'center', fontFamily: UNBOUNDED, fontWeight: 700 };

  return createPortal(
    <div role="dialog" aria-modal="true" onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 50, backgroundColor: 'rgba(6, 35, 28, 0.72)', display: 'flex', justifyContent: 'center', alignItems: top ? 'flex-start' : 'center', overflow: scroll || top ? 'auto' : 'hidden', scrollbarGutter: top ? 'stable' : undefined, padding: `${u(top ? 40 : 24)} ${u(16)}` }}>
      {sent && (
        <img src={cat} alt="котик зі знаком оклику" style={{ position: 'fixed', left: u(-200), bottom: 0, width: u(660), height: u(880), objectFit: 'contain', pointerEvents: 'none' }} />
      )}
      <div onClick={(e) => e.stopPropagation()} style={{ position: 'relative', margin: '0 auto', width: `min(${u(900)}, calc(100vw - 32px))`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(18) }}>
        <h2 style={{ ...plate, borderRadius: u(70), backgroundColor: GREEN, padding: `${u(14)} ${u(28)}`, textTransform: 'uppercase', fontSize: f(24), lineHeight: u(32), whiteSpace: wrap ? 'normal' : 'nowrap' }}>{title}</h2>
        <div style={{ position: 'relative', width: '100%', boxSizing: 'border-box', borderRadius: u(60), backgroundColor: DARK, color: MINT, padding: `${u(26)} ${u(44)} ${u(22)}` }}>
          <button type="button" onClick={onClose} aria-label="закрити" style={{ position: 'absolute', top: u(22), right: u(22), width: u(34), height: u(34), borderRadius: '50%', border: 0, backgroundColor: MINT, color: DARK, cursor: 'pointer', fontFamily: UNBOUNDED, fontSize: f(14), lineHeight: 1 }}>
            ✕
          </button>
          {children}
        </div>
        {sent && <p style={{ ...plate, padding: `${u(16)} ${u(36)}`, borderRadius: u(40), backgroundColor: thanksBg, fontSize: f(28), lineHeight: u(38) }}>{thanks}</p>}
      </div>
    </div>,
    document.body
  );
}

// модальна форма реєстрації студента з валідацією та відправкою в api
export function RegistrationModal({
  title, confirmText, onSubmit, onClose, scroll, wrap, thanksBg,
}: {
  title: string;
  confirmText: string;
  onSubmit: (data: { name: string; group: string; phone: string }) => Promise<unknown>;
  onClose: () => void;
  scroll?: boolean;
  wrap?: boolean;
  thanksBg?: string;
}) {
  const [name, setName] = useState('');
  const [group, setGroup] = useState('');
  const [phone, setPhone] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);
  const [apiError, setApiError] = useState('');

  // перевіряємо коректність полів та наявність підтвердження
  const errors = validateRegistration(name, group, phone);
  const canSubmit = confirmed && !(errors.name || errors.group || errors.phone) && !loading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    try {
      setLoading(true);
      setApiError('');
      await onSubmit({ name: name.trim(), group: group.trim().toUpperCase(), phone: phone.trim() });
      setSent(true);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'не вдалося зберегти заявку. перевірте підключення до сервера.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal scroll={scroll} wrap={wrap} thanksBg={thanksBg} title={title} sent={sent} onClose={onClose} thanks="Дякуємо за реєстрацію! Незабаром твою форму обов’язково опрацює адміністратор">
      <form onSubmit={handleSubmit}>
        <fieldset disabled={sent || loading} style={{ border: 0, margin: 0, padding: 0, minWidth: 0, display: 'flex', flexDirection: 'column', gap: u(14), opacity: sent ? 0.6 : 1 }}>
          <div>
            <Field label="ПІБ для реєстрації" value={name} onChange={setName} />
            <ErrorText>{touched && errors.name}</ErrorText>
          </div>
          <div>
            <Field label="Назва групи у форматі “ХХХ-ХХХ”" value={group} onChange={setGroup} />
            <ErrorText>{touched && errors.group}</ErrorText>
          </div>
          <div>
            <Field label="Номер телефону (з 0) або нікнейм у Telegram через @ для зворотного зв'язку" type="tel" value={phone} onChange={setPhone} />
            <ErrorText>{touched && errors.phone}</ErrorText>
          </div>

          {/* чекбокс згоди / підтвердження */}
          <button type="button" role="checkbox" aria-checked={confirmed} onClick={() => setConfirmed((c) => !c)} style={{ display: 'flex', alignItems: 'center', gap: u(20), width: '100%', boxSizing: 'border-box', padding: `${u(10)} ${u(20)}`, borderRadius: u(40), border: 0, backgroundColor: MINT, color: DARK, textAlign: 'left', cursor: 'pointer', fontFamily: UNBOUNDED, fontSize: f(22), lineHeight: u(30) }}>
            <span style={{ flexShrink: 0, width: u(44), height: u(44), borderRadius: '50%', boxSizing: 'border-box', border: `${u(4)} solid ${GREEN}`, backgroundColor: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {confirmed && <span style={{ width: u(22), height: u(22), borderRadius: '50%', backgroundColor: GREEN }} />}
            </span>
            <span>{confirmText}</span>
          </button>

          {apiError && <p style={{ margin: 0, color: '#FCA5A5', fontSize: f(18), textAlign: 'center', fontFamily: ONEST }}>{apiError}</p>}

          {!sent && (
            <button type="submit" onClick={() => setTouched(true)} style={{ alignSelf: 'center', width: u(260), height: u(64), borderRadius: 9999, border: 0, backgroundColor: GREEN, color: MINT, cursor: canSubmit ? 'pointer' : 'not-allowed', opacity: canSubmit ? 1 : 0.55, fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(28), whiteSpace: 'nowrap' }}>
              {loading ? 'ЧЕКАЙ...' : 'НАДІСЛАТИ'}
            </button>
          )}
        </fieldset>
      </form>
    </Modal>
  );
}
