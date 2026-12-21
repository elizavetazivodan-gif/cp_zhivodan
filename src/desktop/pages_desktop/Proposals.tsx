import React, { useState } from 'react';
import { sendProposal, validateRegistration } from '../../api/api';
import { useIsMobile } from '../../hooks/useIsMobile';
import ProposalsMobile from '../../mobile/pages_mobile/ProposalsMobile';
import {
  DPage, SectionPill, Hero, PillButton, Modal, Field, ErrorText,
  Line, B, abs, u, f, titleMedium, bodyStyle, GREEN, DARK, MINT, UNBOUNDED, ONEST,
} from '../kitDesktop';

import cat1 from '../../assets/cat1.png';
import cat2 from '../../assets/cat2.png';
import hero from '../../assets/group.png';

const stepNumber: React.CSSProperties = { margin: 0, fontFamily: UNBOUNDED, fontWeight: 700, fontSize: f(28), lineHeight: u(36) };

// елемент списку з маркером-крапкою
const Bullet = ({ children }: { children: React.ReactNode }) => (
  <div style={{ position: 'relative', paddingLeft: u(22) }}>
    <span style={{ position: 'absolute', left: u(2), top: 0 }}>•</span>
    {children}
  </div>
);

// десктопна версія сторінки "пропозиції та ідеї" з описом напрямів, кроків та модальним вікном подачі ідеї
function ProposalsDesktop() {
  const [open, setOpen] = useState(false);
  // декоративний котик поверх верхньої частини макета
  const decoration = <img src={cat1} alt="котик із гучномовцем" style={{ ...abs(246, 52), width: u(400), height: u(452), objectFit: 'contain', zIndex: 5, pointerEvents: 'none' }} />;

  return (
    <DPage height={2043} decoration={decoration} overlay={open && <IdeaModal onClose={() => setOpen(false)} />}>
      {/* нижній банер із груповим фото */}
      <Hero src={hero} top={1568} />

      {/* вступний заголовок та заклик поділитися ідеєю */}
      <h1 style={{ ...abs(734, 60), ...titleMedium }}>
        <Line>Маєш ідею?</Line>
        <Line>Поділися нею!</Line>
      </h1>
      <div style={{ ...abs(735, 165), ...bodyStyle }}>
        <Line><B>Ми шукаємо круті пропозиції</B></Line>
        <Line><B>щодо навчання, студентського</B></Line>
        <Line><B>життя та комфорту.</B> Готові</Line>
        <Line>вислухати та реалізувати навіть</Line>
        <Line>найменшу ідею))</Line>
      </div>

      {/* плашка розділу та кнопка відкриття форми пропозицій */}
      <SectionPill x={189} y={365}>Форма для ідей студенства</SectionPill>
      <PillButton x={518} y={473} w={410} onClick={() => setOpen(true)}>Запропонувати ідею</PillButton>

      {/* перелік можливих тем для студентських ініціатив */}
      <h3 style={{ ...abs(100, 596), ...titleMedium }}><Line>Які ідеї можна запропонувати?</Line></h3>
      <div style={{ ...abs(132, 651), ...bodyStyle }}>
        <Bullet><Line><B>Ідеї щодо освітнього процесу, занять та матеріалів</B></Line></Bullet>
        <Bullet><Line><B>Заходи, конкурси, зустрічі та нові активності</B></Line></Bullet>
        <Bullet><Line><B>Комфорт у коледжі</B></Line></Bullet>
        <Bullet>
          <Line><B>Пропозиції щодо простору, умов навчання та</B></Line>
          <Line><B>відпочинку</B></Line>
        </Bullet>
        <Bullet>
          <Line>Будь-яка ідея, яка може зробити студентське життя</Line>
          <Line>кращим)</Line>
        </Bullet>
      </div>

      {/* покроковий опис процесу подачі та розгляду ідеї */}
      <h3 style={{ ...abs(100, 904), ...titleMedium }}><Line>🗣️ «Як це працює?»</Line></h3>
      <h4 style={{ ...abs(119, 955), ...stepNumber }}>01</h4>
      <div style={{ ...abs(119, 991.5), ...bodyStyle }}>
        <Line>💭 Подумай, що можна змінити або</Line>
        <Line>покращити</Line>
      </div>
      <h4 style={{ ...abs(119, 1052), ...stepNumber }}>02</h4>
      <div style={{ ...abs(119, 1088.5), ...bodyStyle }}><Line>📝 Заповни коротку форму</Line></div>
      <h4 style={{ ...abs(119, 1120), ...stepNumber }}>03</h4>
      <div style={{ ...abs(119, 1156.5), ...bodyStyle }}>
        <Line>🚀 Студрада ознайомиться з пропозицією</Line>
        <Line>та, за можливості, допоможе її реалізувати</Line>
      </div>

      {/* акцентна картка з мотиваційним текстом */}
      <div style={{ position: 'relative', left: u(675), top: u(957), width: u(592), height: u(259), borderRadius: u(70), backgroundColor: GREEN, color: MINT }}>
        <h3 style={{ ...abs(52, 34), ...titleMedium }}>
          <Line>Маєш ідею?</Line>
          <Line>Поділися нею!</Line>
        </h3>
        <div style={{ ...abs(52, 130.5), ...bodyStyle, fontWeight: 700 }}>
          <Line>Не бійся пропонувати навіть те, що</Line>
          <Line>здається маленьким. Саме з таких ідей</Line>
          <Line>починаються великі зміни!</Line>
        </div>
      </div>

      <img src={cat2} alt="котик у хустинці" style={{ ...abs(826, 544), width: u(472), height: u(460), objectFit: 'contain', display: 'block' }} />

      {/* завершальна подяка студентам */}
      <h3 style={{ ...abs(403, 1329), ...titleMedium, fontWeight: 700, lineHeight: u(40), width: u(600), textAlign: 'center' }}>
        <Line>Дякуємо, що ділишся</Line>
        <Line>своїми ідеями з нами!</Line>
        <Line>Це надихає ❤️</Line>
      </h3>
    </DPage>
  );
}

// хелпери для малювання круглих радіо- та чекбокс-індикаторів
const dot = (size: number) => <span style={{ width: u(size), height: u(size), borderRadius: '50%', backgroundColor: GREEN }} />;
const circle = (size: number): React.CSSProperties => ({ flexShrink: 0, width: u(size), height: u(size), borderRadius: '50%', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center' });

// модальне вікно подачі ідеї з вибором анонімності, валідацією та відправкою в api
function IdeaModal({ onClose }: { onClose: () => void }) {
  const [mode, setMode] = useState<'anon' | 'contact'>('contact');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [idea, setIdea] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);
  const [apiError, setApiError] = useState('');

  const anon = mode === 'anon';
  // перевіряємо коректність контакту (якщо не анонімно) та мінімальну довжину тексту ідеї
  const errors = validateRegistration(name, '', contact); // група тут не потрібна, її помилку ігноруємо
  const nameError = anon ? '' : errors.name;
  const contactError = anon ? '' : errors.phone;
  const ideaError = idea.trim().length < 5 ? 'опишіть ідею (мінімум 5 символів)' : '';
  const canSubmit = confirmed && !nameError && !contactError && !ideaError && !loading;

  // відправляє пропозицію на бекенд та переводить форму у стан успіху
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    try {
      setLoading(true);
      setApiError('');
      await sendProposal({ ideaText: idea.trim(), contactInfo: anon ? 'Анонімно' : `${name.trim()}, ${contact.trim()}` });
      setSent(true);
    } catch {
      setApiError('не вдалося зберегти пропозицію. перевірте підключення до сервера.');
    } finally {
      setLoading(false);
    }
  };

  // перемикач режиму подачі: анонімно або з контактом
  const option = (id: 'anon' | 'contact', label: string) => (
    <button type="button" role="radio" aria-checked={mode === id} onClick={() => setMode(id)} style={{ display: 'flex', alignItems: 'center', gap: u(14), background: 'transparent', border: 0, padding: 0, color: MINT, cursor: 'pointer', fontFamily: UNBOUNDED, fontSize: f(20), lineHeight: u(28), textAlign: 'left' }}>
      <span style={{ ...circle(32), backgroundColor: MINT }}>{mode === id && dot(16)}</span>
      <span>{label}</span>
    </button>
  );

  return (
    <Modal top title="Форма для твоєї ідеї" thanks="Дякуємо за ідею! Незабаром твою форму обов’язково опрацює адміністратор" sent={sent} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <fieldset disabled={sent || loading} style={{ border: 0, margin: 0, padding: 0, minWidth: 0, display: 'flex', flexDirection: 'column', gap: u(14), opacity: sent ? 0.6 : 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: u(10) }}>
            {option('anon', 'Я хочу залишатися анонімним')}
            {option('contact', 'Я надаю свій контакт для зв’язку')}
          </div>

          {/* поля імені та контакту блокуються при виборі анонімного режиму */}
          <div style={{ opacity: anon ? 0.5 : 1, display: 'flex', flexDirection: 'column', gap: u(14) }}>
            <div>
              <Field label="Якщо бажаєш залишити заявку публічно, запиши своє ПІБ" value={anon ? '' : name} onChange={setName} disabled={anon} placeholder={anon ? 'Поле заблоковано в анонімному режимі' : ''} />
              <ErrorText>{touched && nameError}</ErrorText>
            </div>
            <div>
              <Field label="Номер телефону (з 0) або нікнейм у Telegram через @ для зворотного зв’язку" type="tel" value={anon ? '' : contact} onChange={setContact} disabled={anon} placeholder={anon ? 'Поле заблоковано в анонімному режимі' : ''} />
              <ErrorText>{touched && contactError}</ErrorText>
            </div>
          </div>
          <div>
            <Field label="Занотуй свою ідею або пропозицію нижче, щоб ми могли її розглянути" value={idea} onChange={setIdea} />
            <ErrorText>{touched && ideaError}</ErrorText>
          </div>

          {/* чекбокс підтвердження надсилання */}
          <button type="button" role="checkbox" aria-checked={confirmed} onClick={() => setConfirmed((c) => !c)} style={{ display: 'flex', alignItems: 'center', gap: u(20), width: '100%', boxSizing: 'border-box', padding: `${u(10)} ${u(20)}`, borderRadius: u(40), border: 0, backgroundColor: MINT, color: DARK, textAlign: 'left', cursor: 'pointer', fontFamily: UNBOUNDED, fontWeight: 400, fontSize: f(22), lineHeight: u(30) }}>
            <span style={{ ...circle(44), border: `${u(4)} solid ${GREEN}`, backgroundColor: '#FFFFFF' }}>{confirmed && dot(22)}</span>
            <span>Я підтверджую надсилання своєї форми з ідеєю</span>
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

// головний компонент сторінки пропозицій, що перемикає мобільний або десктопний варіант
export default function Proposals() {
  return useIsMobile() ? <ProposalsMobile /> : <ProposalsDesktop />;
}
