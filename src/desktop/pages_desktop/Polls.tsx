import React, { useEffect, useState } from 'react';
import { fetchPolls, sendPollResponse, sendVote } from '../../api/api';
import { useIsMobile } from '../../hooks/useIsMobile';
import PollsMobile from '../../mobile/pages_mobile/PollsMobile';
import { DPage, Radio, u, f, GREEN, DARK, MINT, UNBOUNDED, OPEN_SANS } from '../kitDesktop';
import cat from '../../assets/cat-exclamation.png';

// опис структури одного питання анкети
type Question = { id: string; text: string; kind: 'scale' | 'choice' | 'row'; options?: { id: string; label: string }[] };

// шкала оцінювання від 5 до 1
const SCALE_VALUES = ['5', '4', '3', '2', '1'];

// хелпер для генерації варіантів відповіді з унікальними ідентифікаторами (q4a, q4b...)
const opts = (q: string, ...labels: string[]) => labels.map((label, i) => ({ id: q + 'abcd'[i], label }));

// перелік питань активного анонімного опитування
const QUESTIONS: Question[] = [
  { id: 'q1', text: 'Як тобі загалом навчання в коледжі?', kind: 'scale' },
  { id: 'q2', text: 'Наскільки тобі комфортно навчатися в коледжі?', kind: 'scale' },
  { id: 'q3', text: 'Наскільки ти задоволений/а роботою студради?', kind: 'scale' },
  { id: 'q4', text: 'Як ти найчастіше дізнаєшся про заходи коледжу?', kind: 'choice', options: opts('q4', 'Від старости групи', 'Із соцмереж', 'Від класного керівника', 'Із сайту студради') },
  { id: 'q5', text: 'Який спосіб комунікації з нами (ОСС) тобі найзручніший?', kind: 'choice', options: opts('q5', 'Сайт студради', 'Telegram', 'Instagram') },
  { id: 'q6', text: 'Чого тобі найбільше не вистачає в студентському житті?', kind: 'choice', options: opts('q6', 'Розважальних заходів', 'Волонтерських ініціатив', 'Networking, студентські зустрічі') },
  { id: 'q7', text: 'Чи знаєш ти, чим займається студентське самоврядування?', kind: 'row', options: opts('q7', 'Так', 'Ні', '50/50') },
];

const pollText: React.CSSProperties = { fontFamily: UNBOUNDED, fontWeight: 400, fontSize: f(26), lineHeight: u(34) };

// десктопна версія сторінки анонімного опитування
function PollsDesktop() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [pollId, setPollId] = useState(1);

  // перевіряємо, чи студент відповів на всі питання перед активацією кнопки
  const allAnswered = QUESTIONS.every((q) => Boolean(answers[q.id]));
  const ready = allAnswered && !loading;

  // завантажуємо список опитувань із сервера і визначаємо id активного
  useEffect(() => {
    fetchPolls()
      .then((list) => {
        const active = list.find((p) => p.isActive) ?? list[0];
        if (active) setPollId(active.id);
      })
      .catch(() => {
        // залишаю значення за замовчуванням pollId = 1
      });
  }, []);

  // обробка відправки форми: зберігаємо повну анкету та окремий голос у бд
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready) return;

    // визначаю індекс обраного варіанта у питанні q6 для лічильника голосів
    const optionIndex = Math.max(0, QUESTIONS.find((q) => q.id === 'q6')?.options?.findIndex((o) => o.id === answers['q6']) ?? 0);
    // формую словник "текст питання -> текстова відповідь" для збереження в анкеті
    const readable: Record<string, string> = {};
    for (const q of QUESTIONS) {
      const raw = answers[q.id];
      if (raw) readable[q.text] = q.options?.find((o) => o.id === raw)?.label ?? raw;
    }

    try {
      setLoading(true);
      setApiError('');
      await sendPollResponse(pollId, readable);
      await sendVote(pollId, optionIndex);
      setSent(true);
    } catch {
      setApiError('не вдалося зберегти голос. перевірте підключення до сервера.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DPage regular>
      {/* плашка-заголовок сторінки */}
      <h1 style={{ margin: 0, backgroundColor: GREEN, color: MINT, borderRadius: 9999, padding: `${u(18)} ${u(60)}`, fontFamily: UNBOUNDED, fontWeight: 700, fontSize: f(34), lineHeight: u(56), textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
        Активне одне анонімне опитування
      </h1>

      {/* контейнер форми опитування */}
      <form onSubmit={handleSubmit} style={{ marginTop: u(60), width: u(1034), boxSizing: 'border-box', padding: `${u(70)} ${u(60)} ${u(64)}`, borderRadius: u(80), backgroundColor: DARK, color: MINT }}>
        <fieldset disabled={sent || loading} style={{ border: 0, margin: 0, padding: 0, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(40), opacity: sent ? 0.6 : 1 }}>
          <p style={{ margin: 0, textAlign: 'center', ...pollText }}>Постав оцінку від 5 до 1, де 5 - найвищий рівень</p>

          {/* рендер кожного питання: шкала, вертикальний список або варіанти в рядок */}
          {QUESTIONS.map((q) => {
            const items = q.kind === 'scale' ? SCALE_VALUES.map((n) => ({ id: n, label: n })) : q.options ?? [];
            const column = q.kind === 'choice';
            return (
              <div key={q.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: u(20) }}>
                <p style={{ margin: 0, textAlign: 'center', ...pollText }}>{q.text}</p>
                <div style={column ? { display: 'flex', flexDirection: 'column', gap: u(14), alignSelf: 'center', width: u(540) } : { display: 'flex', gap: u(q.kind === 'scale' ? 36 : 70), alignItems: 'center' }}>
                  {items.map((o) => (
                    <div key={o.id} style={{ display: 'flex', alignItems: 'center', gap: u(q.kind === 'scale' ? 12 : 16) }}>
                      <Radio checked={answers[q.id] === o.id} onClick={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))} label={o.label} />
                      <span style={pollText}>{o.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {apiError && <p style={{ margin: 0, color: '#FCA5A5', fontSize: f(20), textAlign: 'center', fontFamily: OPEN_SANS }}>{apiError}</p>}

          {/* кнопка відправки відповідей */}
          {!sent && (
            <button type="submit" disabled={!ready} style={{ marginTop: u(8), width: u(280), height: u(70), borderRadius: 9999, backgroundColor: GREEN, color: MINT, border: 0, cursor: ready ? 'pointer' : 'default', opacity: ready ? 1 : 0.5, fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(24), whiteSpace: 'nowrap' }}>
              {loading ? 'ЧЕКАЙ...' : 'НАДІСЛАТИ'}
            </button>
          )}
        </fieldset>
      </form>

      {/* підпис під формою: змінюється після успішної відправки */}
      <p style={{ margin: `${u(50)} 0 0`, width: u(1000), padding: `0 ${u(40)}`, boxSizing: 'border-box', textAlign: 'center', fontFamily: UNBOUNDED, fontWeight: 700, fontSize: f(34), lineHeight: u(42) }}>
        {sent ? (
          <>
            <span style={{ display: 'block' }}>Дякуємо за участь! Твою відповідь</span>
            <span style={{ display: 'block' }}>обов’язково опрацює адміністратор</span>
          </>
        ) : (
          <span style={{ display: 'block', whiteSpace: 'nowrap' }}>Нагадуємо, опитування є анонімним</span>
        )}
      </p>

      {/* декоративний котик після відправки */}
      {sent && <img src={cat} alt="котик зі знаком оклику" style={{ position: 'absolute', left: u(-200), bottom: 0, width: u(660), height: u(880), objectFit: 'contain', pointerEvents: 'none' }} />}
    </DPage>
  );
}

// головний компонент сторінки опитувань, що обирає мобільну або десктопну версію
export default function Polls() {
  return useIsMobile() ? <PollsMobile questions={QUESTIONS} scale={SCALE_VALUES} /> : <PollsDesktop />;
}
