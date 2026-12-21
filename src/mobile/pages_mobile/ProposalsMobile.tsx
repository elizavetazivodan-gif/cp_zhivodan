import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import cat1 from '../../assets/cat1.png';
import cat2 from '../../assets/cat2.png';
import cat from '../../assets/cat-exclamation.png';
import hero from '../../assets/group.png';
import { sendProposal, validateRegistration } from '../../api/api';
import {
  MPage, Pill, Btn, Hero, RadioRow, inputStyle, smallUnb,
  hStyle, pStyle, GREEN, DARK, MINT, ONEST, UNBOUNDED,
} from '../kit';

const title: React.CSSProperties = { ...hStyle, fontWeight: 500, fontSize: 20 };

// єдиний розмір шрифту для підписів і полів форми (як у FaqMobile)
const FORM_FONT = 14;

// приклади тематичних напрямів для студентських пропозицій
const IDEAS = [
  'Ідеї щодо освітнього процесу, занять та матеріалів',
  'Заходи, конкурси, зустрічі та нові активності',
  'Комфорт у коледжі',
  'Пропозиції щодо простору, умов навчання та відпочинку',
];

// покроковий опис того, як опрацьовується подана ідея
const STEPS = [
  { n: '01', t: '💭 Подумай, що можна змінити або покращити' },
  { n: '02', t: '📝 Заповни коротку форму' },
  { n: '03', t: '🚀 Студрада ознайомиться з пропозицією та, за можливості, допоможе її реалізувати' },
];

const errStyle: React.CSSProperties = { color: '#FCA5A5', fontSize: 12, fontFamily: ONEST };

// підписане поле форми; у заблокованому режимі стає напівпрозорим
function Field({ label, value, onChange, type = 'text', disabled, placeholder }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  disabled?: boolean;
  placeholder?: string;
}) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0, opacity: disabled ? 0.5 : 1 }}>
      <span style={{ ...smallUnb, fontSize: FORM_FONT }}>{label}</span>
      <input
        className="idea-modal-input"
        type={type}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        style={{
          ...inputStyle,
          fontSize: FORM_FONT,
          padding: '0 16px',
          minWidth: 0,
          width: '100%',
          boxSizing: 'border-box',
          cursor: disabled ? 'not-allowed' : 'text',
        }}
      />
    </label>
  );
}

// модальна форма ідеї: ті самі питання, що у faq, але для ідеї
function IdeaModal({ onClose }: { onClose: () => void }) {
  const [anon, setAnon] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [idea, setIdea] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);
  const [apiError, setApiError] = useState('');

  // контакт перевіряємо лише не в анонімному режимі; групу ігноруємо
  const errors = anon ? { name: '', phone: '' } : validateRegistration(name, '', phone);
  const ideaError = idea.trim() === '' ? 'Введіть свою ідею' : '';
  const canSubmit = confirmed && !errors.name && !errors.phone && !ideaError && !loading;

  // закриття по escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // відправка ідеї в api пропозицій
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    try {
      setLoading(true);
      setApiError('');
      await sendProposal({ ideaText: idea.trim(), contactInfo: anon ? 'Анонімно' : `${name.trim()}, ${phone.trim()}` });
      setSent(true);
    } catch {
      setApiError('не вдалося надіслати ідею. перевірте підключення до сервера.');
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 100, backgroundColor: 'rgba(6, 35, 28, 0.72)', overflowY: 'auto', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '16px 12px' }}
    >
      {/* розмір плейсхолдера точно як у FaqMobile */}
      <style>{'.idea-modal-input::placeholder{font-size:11px}'}</style>

      <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* плашка-заголовок */}
        <h2 style={{ margin: 0, backgroundColor: GREEN, color: MINT, borderRadius: 28, padding: '16px 18px', textAlign: 'center', textTransform: 'uppercase', fontFamily: UNBOUNDED, fontWeight: 700, fontSize: 14, lineHeight: 1.4 }}>
          Форма для твоєї ідеї
        </h2>

        <div style={{ position: 'relative', backgroundColor: DARK, color: MINT, borderRadius: 28, padding: '56px 16px 22px' }}>
          <button type="button" onClick={onClose} aria-label="закрити" style={{ position: 'absolute', top: 12, right: 12, width: 36, height: 36, borderRadius: '50%', border: 0, backgroundColor: MINT, color: DARK, cursor: 'pointer', fontFamily: UNBOUNDED, fontSize: 14, lineHeight: 1 }}>
            ✕
          </button>

          <form onSubmit={handleSubmit}>
            <fieldset disabled={sent || loading} style={{ border: 0, margin: 0, padding: 0, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 14, opacity: sent ? 0.6 : 1 }}>
              {/* анонімно чи з контактом */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <RadioRow checked={anon} onClick={() => setAnon(true)} label="Я хочу залишатися анонімним" />
                <RadioRow checked={!anon} onClick={() => setAnon(false)} label="Я надаю свій контакт для зв’язку" />
              </div>

              {/* у анонімному режимі поля заблоковані */}
              <div style={{ minWidth: 0 }}>
                <Field
                  label="Якщо бажаєш залишити заявку публічно, запиши своє ПІБ"
                  value={anon ? '' : name}
                  onChange={setName}
                  disabled={anon}
                  placeholder={anon ? 'Поле заблоковано в анонімному режимі' : ''}
                />
                {touched && errors.name && <span style={errStyle}>{errors.name}</span>}
              </div>
              <div style={{ minWidth: 0 }}>
                <Field
                  label="Номер телефону (з 0) або нікнейм у Telegram через @ для зворотного зв'язку"
                  type="tel"
                  value={anon ? '' : phone}
                  onChange={setPhone}
                  disabled={anon}
                  placeholder={anon ? 'Поле заблоковано в анонімному режимі' : ''}
                />
                {touched && errors.phone && <span style={errStyle}>{errors.phone}</span>}
              </div>

              {/* сама ідея */}
              <div style={{ minWidth: 0 }}>
                <Field label="Занотуй свою ідею нижче, щоб ми могли її розглянути" value={idea} onChange={setIdea} />
                {touched && ideaError && <span style={errStyle}>{ideaError}</span>}
              </div>

              {/* підтвердження надсилання */}
              <button
                type="button"
                role="checkbox"
                aria-checked={confirmed}
                onClick={() => setConfirmed((c) => !c)}
                style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 24, border: 0, backgroundColor: MINT, color: DARK, textAlign: 'left', cursor: 'pointer', ...smallUnb, fontSize: 13 }}
              >
                <span style={{ flexShrink: 0, width: 30, height: 30, borderRadius: '50%', boxSizing: 'border-box', border: `3px solid ${GREEN}`, backgroundColor: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {confirmed && <span style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: GREEN }} />}
                </span>
                <span>Я підтверджую надсилання своєї форми з ідеєю</span>
              </button>

              {apiError && <p style={{ margin: 0, color: '#FCA5A5', fontSize: 13, textAlign: 'center', fontFamily: ONEST }}>{apiError}</p>}

              {!sent && (
                <button
                  type="submit"
                  onClick={() => setTouched(true)}
                  style={{ alignSelf: 'center', width: '100%', maxWidth: 260, height: 52, borderRadius: 9999, border: 0, backgroundColor: GREEN, color: MINT, cursor: canSubmit ? 'pointer' : 'not-allowed', opacity: canSubmit ? 1 : 0.55, fontFamily: UNBOUNDED, fontWeight: 500, fontSize: 16 }}
                >
                  {loading ? 'НАДСИЛАННЯ...' : 'НАДІСЛАТИ'}
                </button>
              )}
            </fieldset>
          </form>
        </div>

        {/* подяка після відправки */}
        {sent && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, backgroundColor: GREEN, borderRadius: 28, padding: '14px 16px' }}>
            <img src={cat} alt="котик зі знаком оклику" style={{ width: 96, flexShrink: 0, objectFit: 'contain' }} />
            <p style={{ margin: 0, flex: 1, fontFamily: UNBOUNDED, fontWeight: 700, fontSize: 13, lineHeight: 1.4, color: MINT }}>
              Дякуємо за ідею! Незабаром твою форму обов’язково опрацює адміністратор
            </p>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

// мобільна сторінка "пропозиції та ідеї" з описом напрямів, кроків і формою надсилання
export default function ProposalsMobile() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <MPage overlap>
      {/* вітальний блок із котиком та закликом поділитися ідеєю */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, marginTop: -16, position: 'relative', zIndex: 2 }}>
        <img src={cat1} alt="котик із гучномовцем" style={{ width: '44%', flexShrink: 0, objectFit: 'contain', display: 'block', marginTop: -6 }} />
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 22 }}>
          <h1 style={title}>Маєш ідею? Поділися нею!</h1>
          <p style={{ ...pStyle, fontSize: 15 }}>
            <b>Ми шукаємо круті пропозиції щодо навчання, студентського життя та комфорту.</b> Готові вислухати та реалізувати
            навіть найменшу ідею))
          </p>
        </div>
      </div>

      <Pill>Форма для ідей студенства</Pill>
      {/* кнопка відкриття модальної форми подачі ідеї */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Btn inline onClick={() => setOpenModal(true)}>
          Запропонувати ідею
        </Btn>
      </div>

      {/* перелік можливих тем для пропозицій */}
      <h3 style={title}>Які ідеї можна запропонувати?</h3>
      <ul style={{ ...pStyle, margin: 0, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {IDEAS.map((t) => (
          <li key={t}>
            <b>{t}</b>
          </li>
        ))}
        <li>Будь-яка ідея, яка може зробити студентське життя кращим)</li>
      </ul>

      {/* кроки подачі та розгляду пропозиції */}
      <h3 style={title}>🗣️ «Як це працює?»</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {STEPS.map((s) => (
          <div key={s.n} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <h4 style={{ margin: 0, fontFamily: UNBOUNDED, fontWeight: 700, fontSize: 20, lineHeight: 1.3 }}>{s.n}</h4>
            <p style={pStyle}>{s.t}</p>
          </div>
        ))}
      </div>

      {/* картка з котиком, що сидить на її верхньому краї */}
      <div style={{ display: 'flex', flexDirection: 'column', marginTop: 8 }}>
        <img src={cat2} alt="котик у хустинці" style={{ width: '42%', alignSelf: 'flex-end', marginRight: 20, marginBottom: -26, objectFit: 'contain', position: 'relative', zIndex: 1 }} />
        <div style={{ backgroundColor: GREEN, color: MINT, borderRadius: 36, padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h3 style={title}>Маєш ідею? Поділися нею!</h3>
          <p style={{ ...pStyle, fontWeight: 700 }}>
            Не бійся пропонувати навіть те, що здається маленьким. Саме з таких ідей починаються великі зміни!
          </p>
        </div>
      </div>

      <h3 style={{ ...hStyle, fontSize: 21, textAlign: 'center', marginTop: 12 }}>
        Дякуємо, що ділишся своїми ідеями з нами! Це надихає ❤️
      </h3>

      {/* нижній банер із груповим фото */}
      <Hero src={hero} />

      {openModal && <IdeaModal onClose={() => setOpenModal(false)} />}
    </MPage>
  );
}
