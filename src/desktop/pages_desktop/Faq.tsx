import React, { useState } from 'react';
import { sendProposal, validateRegistration } from '../../api/api';
import { useIsMobile } from '../../hooks/useIsMobile';
import FaqMobile from '../../mobile/pages_mobile/FaqMobile';
import { DPage, TitlePill, Radio, ErrorText, Line, u, f, GREEN, DARK, MINT, UNBOUNDED, OPEN_SANS } from '../kitDesktop';
import cat from '../../assets/cat-exclamation.png';

// формує об'єкт повідомлення чату: непарний id — питання студента (зліва), парний — відповідь ради (справа)
const msg = (id: number, w: number, h: number, lines: string[]) => ({ id, q: id % 2 === 1, w, h, lines });

// набір готових питань і відповідей для першокурсників та студентів коледжу
const CHAT = [
  msg(1, 429, 146, ['Чи можна бути', 'одночасно у двох', 'міністерствах?']),
  msg(2, 619, 236, ['Ні, офіційно можна бути лише в', 'одному міністерстві. Проте', 'міністерства можуть', 'співпрацювати над спільними', 'проєктами']),
  msg(3, 428, 117, ['Профспілка - це теж', 'міністерство?']),
  msg(4, 620, 237, ['Ні, профспілка - це окрема від', 'ОСМ організація, яка, зокрема,', 'надає фінансову підтримку', 'студентам і працівникам', 'коледжу.']),
  msg(5, 428, 117, ['Що потрібно робити', 'члену міністерства?']),
  msg(6, 620, 237, ['Працювати над проєктами, брати', 'участь у зборах щонайменше раз', 'на місяць та пропонувати власні', 'ідеї. За активність надаємо +0.5', 'бала']),
  msg(7, 428, 147, ['Чи можна вступити', 'до ОСМ посеред', 'навчального року?']),
  msg(8, 620, 237, ['Так! Цього року набір триває до', 'кінця навчального року.', 'Заповніть анкету у відповідному', 'розділі, вони переглядаються раз', 'на тиждень']),
  msg(9, 453, 146, ['Чи можна перейти до', 'іншого міністерства', 'або вийти з нього?']),
  msg(10, 620, 236, ['Так! Для переходу потрібно', 'узгодити рішення з керівниками', 'обох міністерств. Якщо хочете', 'припинити участь, повідомте про', 'це свого міністра']),
  msg(11, 477, 146, ['Чи обов’язково', 'вступати до ОСМ, щоб', 'брати участь у заходах?']),
  msg(12, 620, 199, ['Ні! Усі студенти можуть', 'долучатися до конкурсів, заходів', 'і зустрічей, які організовує ОСМ,', 'незалежно від членства']),
  msg(13, 570, 146, ['Чи можу я вступити до ОСМ,', 'якщо перебуваю за кордоном', 'або в іншому місті?']),
  msg(14, 711, 245, ['Так! Ми працюємо дистанційно, тому до', 'команди можна долучитися з будь-', 'якого міста чи країни. Очні зустрічі', 'відвідуються за можливості, якщо', 'цього потребує завдання']),
];

// локальні стилі текстів форми та діалогових бульбашок
const pollText: React.CSSProperties = { fontFamily: UNBOUNDED, fontWeight: 400, fontSize: f(26), lineHeight: u(34) };
const chatText: React.CSSProperties = { fontFamily: UNBOUNDED, fontWeight: 400, fontSize: f(30), lineHeight: u(39.5) };
const fieldStyle: React.CSSProperties = { boxSizing: 'border-box', width: u(640), height: u(64), border: 0, outline: 'none', borderRadius: 9999, backgroundColor: MINT, color: DARK, padding: `0 ${u(32)}`, fontFamily: UNBOUNDED, fontWeight: 400, fontSize: f(24) };

// режими подачі запитання: анонімно або з контактом для зворотного зв'язку
const OPTIONS = [
  ['anon', 'Я хочу залишатися анонімним'],
  ['contact', 'Я надаю свій контакт для зв’язку'],
] as const;

// десктопна версія сторінки faq з формою звернення та списком поширених питань
function FaqDesktop() {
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
  const questionError = question.trim() === '' ? 'введіть своє питання' : '';
  const canSubmit = !nameError && !contactError && !questionError && !loading;

  // відправляє запитання на бекенд через api пропозицій із префіксом faq
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    try {
      setLoading(true);
      setApiError('');
      await sendProposal({ ideaText: `Питання (FAQ): ${question.trim()}`, contactInfo: anon ? 'Анонімно' : `${name.trim()}, ${phone.trim()}` });
      setSent(true);
    } catch {
      setApiError('не вдалося надіслати питання. перевірте підключення до сервера.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DPage regular>
      <TitlePill>Твоє питання - наша відповідь</TitlePill>

      {/* картка форми для відправки нового запитання до ради */}
      <div style={{ position: 'relative', width: u(1034), marginTop: u(60) }}>
        <form onSubmit={handleSubmit} style={{ width: u(1034), boxSizing: 'border-box', padding: `${u(70)} ${u(60)} ${u(64)}`, borderRadius: u(80), backgroundColor: DARK, color: MINT }}>
          <fieldset disabled={sent || loading} style={{ border: 0, margin: 0, padding: 0, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(32), opacity: sent ? 0.6 : 1 }}>
            {/* перемикач анонімного та публічного формату звернення */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: u(14), alignSelf: 'center', width: u(640) }}>
              {OPTIONS.map(([id, label]) => (
                <div key={id} style={{ display: 'flex', alignItems: 'center', gap: u(16) }}>
                  <Radio checked={contact === id} onClick={() => setContact(id)} label={label} />
                  <span style={pollText}>{label}</span>
                </div>
              ))}
            </div>

            {/* поля імені та контакту блокуються в анонімному режимі */}
            <p style={{ margin: 0, textAlign: 'center', ...pollText, opacity: anon ? 0.5 : 1 }}>
              Якщо бажаєш залишити заявку публічно, запиши своє ПІБ
            </p>
            <input type="text" aria-label="Ім’я" disabled={anon} placeholder={anon ? 'Поле заблоковано в анонімному режимі' : ''} value={anon ? '' : name} onChange={(e) => setName(e.target.value)} onBlur={() => !anon && name !== '' && setTouched(true)} style={{ ...fieldStyle, opacity: anon ? 0.5 : 1, cursor: anon ? 'not-allowed' : 'text' }} />
            <ErrorText>{touched && nameError}</ErrorText>
            <p style={{ margin: 0, textAlign: 'center', ...pollText, opacity: anon ? 0.5 : 1 }}>
              Номер телефону (з 0) або нікнейм у Telegram через @ для зворотного зв'язку
            </p>
            <input type="tel" aria-label="Номер телефону або нікнейм у Telegram" disabled={anon} placeholder={anon ? 'Поле заблоковано в анонімному режимі' : ''} value={anon ? '' : phone} onChange={(e) => setPhone(e.target.value)} onBlur={() => !anon && phone !== '' && setTouched(true)} style={{ ...fieldStyle, opacity: anon ? 0.5 : 1, cursor: anon ? 'not-allowed' : 'text' }} />
            <ErrorText>{touched && contactError}</ErrorText>

            {/* поле самого запитання */}
            <p style={{ margin: 0, textAlign: 'center', ...pollText }}>Занотуй своє питання нижче, щоб ми надали тобі відповідь</p>
            <input type="text" aria-label="Твоє питання" value={question} onChange={(e) => setQuestion(e.target.value)} style={fieldStyle} />
            <ErrorText>{touched && questionError}</ErrorText>

            {apiError && <p style={{ margin: 0, color: '#FCA5A5', fontSize: f(20), textAlign: 'center', fontFamily: OPEN_SANS }}>{apiError}</p>}

            {/* кнопка надсилання запитання */}
            {!sent && (
              <button type="submit" onClick={() => setTouched(true)} style={{ marginTop: u(8), width: u(280), height: u(70), borderRadius: 9999, backgroundColor: GREEN, color: MINT, border: 0, cursor: canSubmit ? 'pointer' : 'not-allowed', opacity: canSubmit ? 1 : 0.5, fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(24), whiteSpace: 'nowrap' }}>
                {loading ? 'ЧЕКАЙ...' : 'НАДІСЛАТИ'}
              </button>
            )}
          </fieldset>
        </form>
        {/* декоративна ілюстрація з'являється після успішної відправки */}
        {sent && <img src={cat} alt="котик зі знаком оклику" style={{ position: 'absolute', left: u(-400), bottom: u(-129), width: u(660), height: u(880), objectFit: 'contain', pointerEvents: 'none' }} />}
      </div>

      {/* плашка подяки після відправки запитання */}
      {sent && (
        <p style={{ margin: `${u(36)} 0 0`, width: u(1034), boxSizing: 'border-box', padding: `${u(22)} ${u(40)}`, borderRadius: u(40), backgroundColor: GREEN, color: MINT, textAlign: 'center', fontFamily: UNBOUNDED, fontWeight: 700, fontSize: f(30), lineHeight: u(38) }}>
          Дякуємо за ініціативу! Незабаром твоє питання обов’язково опрацює адміністратор
        </p>
      )}

      <div style={{ marginTop: u(90) }}>
        <TitlePill>Питання, на які вже є відповідь</TitlePill>
      </div>

      {/* діалогова стрічка з готовими відповідями */}
      <div style={{ width: u(1150), marginTop: u(60), display: 'flex', flexDirection: 'column', gap: u(36) }}>
        {CHAT.map((m) => (
          <div key={m.id} data-reveal style={{ display: 'flex', flexDirection: 'column', alignItems: m.q ? 'flex-start' : 'flex-end' }}>
            <span style={{ ...chatText, fontSize: f(24), lineHeight: u(40), color: GREEN, marginBottom: u(6) }}>
              {m.q ? 'Студент коледжу' : 'Організація студентської молоді'}
            </span>
            <div style={{ ...chatText, width: `calc(${u(m.w)} + 16px)`, minHeight: `calc(${u(m.h)} + 16px)`, boxSizing: 'border-box', backgroundColor: m.q ? GREEN : DARK, color: MINT, borderRadius: m.q ? `${u(48)} ${u(48)} ${u(48)} ${u(6)}` : `${u(48)} ${u(48)} ${u(6)} ${u(48)}`, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: m.q ? 'flex-start' : 'flex-end', padding: m.q ? '12px 24px 12px 28px' : '12px 28px 12px 24px', textAlign: m.q ? 'left' : 'right' }}>
              {m.lines.map((l) => <Line key={l}>{l}</Line>)}
            </div>
          </div>
        ))}
      </div>
    </DPage>
  );
}

// головний компонент сторінки faq, що обирає мобільну або десктопну версію
export default function Faq() {
  return useIsMobile() ? <FaqMobile chat={CHAT} /> : <FaqDesktop />;
}
