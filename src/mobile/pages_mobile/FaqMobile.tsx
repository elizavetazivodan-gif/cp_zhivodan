import { smallUnb, inputStyle } from '../../styles/styles';
import React, { useState } from 'react';
import { MPage, Pill, RadioRow, ThanksCat, GREEN, DARK, MINT, UNBOUNDED, ONEST } from '../kit';
import { sendProposal, validateRegistration } from '../../api/api';

// структура повідомлення у блоці частих запитань (q: true — питання студента, false — відповідь ради)
type Msg = { id: number; q: boolean; lines: string[] };

// єдиний розмір шрифту для підписів і полів форми
const FORM_FONT = 14;

// мобільна сторінка faq з формою подачі запитання та чатом готових відповідей
export default function FaqMobile({ chat }: { chat: Msg[] }) {
  const [contact, setContact] = useState<'anon' | 'contact'>('anon');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [question, setQuestion] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [touched, setTouched] = useState(false);

  const anon = contact === 'anon';
  // перевіряємо контакт (ім’я + телефон або telegram-нікнейм), якщо не анонімно, та наявність питання
  const errors = validateRegistration(name, '', phone); // група тут не потрібна, її помилку ігноруємо
  const nameError = anon ? '' : errors.name;
  const contactError = anon ? '' : errors.phone;
  const questionError = question.trim() === '' ? 'Введіть своє питання' : '';
  const canSubmit = !nameError && !contactError && !questionError && !loading;

  // стиль полів контакту: приглушені в анонімному режимі
  const lockedInput: React.CSSProperties = {
    ...inputStyle,
    fontSize: FORM_FONT,
    padding: '0 16px',
    opacity: anon ? 0.5 : 1,
    cursor: anon ? 'not-allowed' : 'text',
  };
  const errStyle: React.CSSProperties = { color: '#FCA5A5', fontSize: 12, fontFamily: ONEST };

  // відправка запитання через api пропозицій з позначкою faq
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;

    try {
      setLoading(true);
      setApiError('');
      await sendProposal({
        ideaText: `Питання (FAQ): ${question.trim()}`,
        contactInfo: anon ? 'Анонімно' : `${name.trim()}, ${phone.trim()}`,
      });
      setSent(true);
    } catch {
      setApiError('не вдалося надіслати питання. перевірте підключення до сервера.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MPage>
      <Pill>Твоє питання - наша відповідь</Pill>

      {/* форма звернення з вибором анонімності */}
      <form
        onSubmit={handleSubmit}
        style={{ backgroundColor: DARK, color: MINT, borderRadius: 40, padding: '30px 20px' }}
      >
        <fieldset
          disabled={sent || loading}
          style={{ border: 0, margin: 0, padding: 0, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 18, opacity: sent ? 0.6 : 1 }}
        >
          {/* перемикач між анонімним та публічним зверненням */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <RadioRow checked={contact === 'anon'} onClick={() => setContact('anon')} label="Я хочу залишатися анонімним" />
            <RadioRow checked={contact === 'contact'} onClick={() => setContact('contact')} label="Я надаю свій контакт для зв’язку" />
          </div>

          {/* поля імені та контакту блокуються в анонімному режимі; розмір плейсхолдера менший, щоб текст вміщувався */}
          <style>{'.faq-m-input::placeholder{font-size:11px}'}</style>
          <p style={{ ...smallUnb, fontSize: FORM_FONT, margin: 0, opacity: anon ? 0.5 : 1 }}>
            Якщо бажаєш залишити заявку публічно, запиши своє ПІБ
          </p>
          <div>
            <input
              className="faq-m-input"
              type="text"
              aria-label="Ім’я"
              disabled={anon}
              placeholder={anon ? 'Поле заблоковано в анонімному режимі' : ''}
              value={anon ? '' : name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => !anon && name !== '' && setTouched(true)}
              style={lockedInput}
            />
            {touched && nameError && <span style={errStyle}>{nameError}</span>}
          </div>

          <p style={{ ...smallUnb, fontSize: FORM_FONT, margin: 0, opacity: anon ? 0.5 : 1 }}>
            Номер телефону (з 0) або нікнейм у Telegram через @ для зворотного зв'язку
          </p>
          <div>
            <input
              className="faq-m-input"
              type="tel"
              aria-label="Номер телефону або нікнейм у Telegram"
              disabled={anon}
              placeholder={anon ? 'Поле заблоковано в анонімному режимі' : ''}
              value={anon ? '' : phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={() => !anon && phone !== '' && setTouched(true)}
              style={lockedInput}
            />
            {touched && contactError && <span style={errStyle}>{contactError}</span>}
          </div>

          <p style={{ ...smallUnb, fontSize: FORM_FONT, margin: 0 }}>
            Занотуй своє питання нижче, щоб ми надали тобі відповідь
          </p>
          <div>
            <input
              type="text"
              aria-label="Твоє питання"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              style={{ ...inputStyle, fontSize: FORM_FONT, padding: '0 16px' }}
            />
            {touched && questionError && <span style={errStyle}>{questionError}</span>}
          </div>

          {apiError && (
            <p style={{ margin: 0, color: '#FCA5A5', fontSize: 13, textAlign: 'center', fontFamily: UNBOUNDED }}>
              {apiError}
            </p>
          )}

          {!sent && (
            <button
              type="submit"
              onClick={() => setTouched(true)}
              style={{
                alignSelf: 'center',
                padding: '0 34px',
                height: 52,
                borderRadius: 9999,
                backgroundColor: GREEN,
                color: MINT,
                border: 0,
                cursor: canSubmit ? 'pointer' : 'not-allowed',
                opacity: canSubmit ? 1 : 0.5,
                fontFamily: UNBOUNDED,
                fontWeight: 500,
                fontSize: 16,
              }}
            >
              {loading ? 'ЧЕКАЙ...' : 'НАДІСЛАТИ'}
            </button>
          )}
        </fieldset>
      </form>

      {/* повідомлення про успішну відправку */}
      {sent && <ThanksCat>Дякуємо за ініціативу! Незабаром твоє питання обов’язково опрацює адміністратор</ThanksCat>}

      <Pill>Питання, на які вже є відповідь</Pill>

      {/* стрічка готових питань та відповідей у вигляді діалогу */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {chat.map((m) => (
          <div key={m.id} data-reveal style={{ display: 'flex', flexDirection: 'column', alignItems: m.q ? 'flex-start' : 'flex-end', gap: 4 }}>
            <span style={{ fontFamily: UNBOUNDED, fontSize: 11, lineHeight: 1.4, color: GREEN, maxWidth: '100%', textAlign: m.q ? 'left' : 'right' }}>
              {m.q ? 'Студент коледжу' : 'Організація студентської молоді'}
            </span>
            <div
              style={{
                maxWidth: '88%',
                boxSizing: 'border-box',
                padding: '14px 18px',
                backgroundColor: m.q ? GREEN : DARK,
                color: MINT,
                borderRadius: m.q ? '26px 26px 26px 4px' : '26px 26px 4px 26px',
                fontFamily: UNBOUNDED,
                fontWeight: 400,
                fontSize: 13,
                lineHeight: 1.55,
                overflowWrap: 'anywhere',
              }}
            >
              {m.lines.join(' ')}
            </div>
          </div>
        ))}
      </div>
    </MPage>
  );
}
