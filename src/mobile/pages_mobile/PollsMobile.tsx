import React, { useEffect, useState } from 'react';
import { MPage, Pill, RadioRow, ThanksCat, smallUnb, GREEN, DARK, MINT, UNBOUNDED } from '../kit';
import { fetchPolls, sendVote, sendPollResponse } from '../../api/api';

// тип питання опитування: шкала, список варіантів або варіанти в рядок
type Question = {
  id: string;
  text: string;
  kind: 'scale' | 'choice' | 'row';
  options?: { id: string; label: string }[];
};

// мобільна сторінка активного анонімного опитування з відправкою голосу та повної анкети в api
export default function PollsMobile({ questions, scale }: { questions: Question[]; scale: string[] }) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [activePollId, setActivePollId] = useState<number | null>(null);

  // зберігає обрану відповідь для конкретного питання за його id
  const pick = (key: string, value: string) => setAnswers((a) => ({ ...a, [key]: value }));
  // перевіряє, чи заповнені всі питання перед відправкою
  const allAnswered = questions.every((q) => Boolean(answers[q.id])) && !loading;

  // завантажує список опитувань і знаходить id активного
  useEffect(() => {
    let mounted = true;
    fetchPolls()
      .then((list: any[]) => {
        if (!mounted || !Array.isArray(list)) return;
        const active = list.find((p) => p.isActive ?? p.IsActive) ?? list[0];
        if (active) setActivePollId(active.id ?? active.Id ?? null);
      })
      .catch(() => {
        // якщо опитування в бд немає, спробуємо використати id = 1 як запасний варіант
      });
    return () => {
      mounted = false;
    };
  }, []);

  // формує відповіді та відправляє окремий голос і повну анкету на бекенд
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;

    const pollId = activePollId ?? 1;

    try {
      setLoading(true);
      setApiError('');

      // переводимо id варіантів у читабельні підписи з прив'язкою до тексту питання
      const formattedAnswers: Record<string, string> = {};
      questions.forEach((q) => {
        const val = answers[q.id];
        const optLabel = q.options?.find((o) => o.id === val)?.label;
        formattedAnswers[q.text] = optLabel ?? val;
      });

      // індекс варіанта для таблиці голосів беремо з першого шкального питання
      const firstScaleVal = questions.find((q) => q.kind === 'scale');
      const optionIndex = firstScaleVal ? Number(answers[firstScaleVal.id]) || 1 : 1;

      await sendVote(pollId, optionIndex);
      await sendPollResponse(pollId, formattedAnswers);

      setSent(true);
    } catch {
      setApiError('не вдалося надіслати відповіді. перевірте підключення до сервера.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MPage>
      <Pill>Активне одне анонімне опитування</Pill>

      {/* форма проходження анонімного опитування */}
      <form
        onSubmit={handleSubmit}
        style={{ backgroundColor: DARK, color: MINT, borderRadius: 40, padding: '30px 22px' }}
      >
        <fieldset
          disabled={sent || loading}
          style={{ border: 0, margin: 0, padding: 0, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 24, opacity: sent ? 0.6 : 1 }}
        >
          <p style={{ ...smallUnb, margin: 0 }}>Постав оцінку від 5 до 1, де 5 - найвищий рівень</p>

          {/* рендеримо питання залежно від їхнього типу відображення */}
          {questions.map((q) => (
            <div key={q.id} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <p style={{ ...smallUnb, margin: 0 }}>{q.text}</p>

              {q.kind === 'scale' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px' }}>
                  {scale.map((n) => (
                    <RadioRow key={n} checked={answers[q.id] === n} onClick={() => pick(q.id, n)} label={n} />
                  ))}
                </div>
              )}

              {q.kind === 'choice' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {q.options?.map((o) => (
                    <RadioRow key={o.id} checked={answers[q.id] === o.id} onClick={() => pick(q.id, o.id)} label={o.label} />
                  ))}
                </div>
              )}

              {q.kind === 'row' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 22px' }}>
                  {q.options?.map((o) => (
                    <RadioRow key={o.id} checked={answers[q.id] === o.id} onClick={() => pick(q.id, o.id)} label={o.label} />
                  ))}
                </div>
              )}
            </div>
          ))}

          {apiError && (
            <p style={{ margin: 0, color: '#FCA5A5', fontSize: 13, textAlign: 'center', fontFamily: UNBOUNDED }}>
              {apiError}
            </p>
          )}

          {/* кнопка надсилання з'являється, поки форму ще не відправлено */}
          {!sent && (
            <button
              type="submit"
              disabled={!allAnswered}
              style={{
                alignSelf: 'center',
                padding: '0 34px',
                height: 52,
                borderRadius: 9999,
                backgroundColor: GREEN,
                color: MINT,
                border: 0,
                cursor: allAnswered ? 'pointer' : 'default',
                opacity: allAnswered ? 1 : 0.5,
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

      {/* фінальне повідомлення з котиком або нагадування про анонімність */}
      {sent ? (
        <ThanksCat>Дякуємо за участь! Твою відповідь обов’язково опрацює адміністратор</ThanksCat>
      ) : (
        <p style={{ margin: 0, textAlign: 'center', fontFamily: UNBOUNDED, fontWeight: 700, fontSize: 16, lineHeight: 1.45 }}>
          Нагадуємо, опитування є анонімним
        </p>
      )}
    </MPage>
  );
}
