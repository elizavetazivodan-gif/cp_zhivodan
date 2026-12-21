import { useDark, hStyle, pStyle } from '../../styles/styles';
import React, { useState } from 'react';
import org1 from '../../assets/org1.jpg';
import org2 from '../../assets/org2.jpg';
import { sendProposal } from '../../api/api';
import {
  MPage, OvalPhoto, TgTag, MobileRegistrationModal, SocialBar,
  GREEN, DARK, MINT, NIGHT, UNBOUNDED,
} from '../kit';

// структура даних учасника команди студради
type Member = {
  role: [string, string];
  name: [string, string];
  tag?: { text: string; link: string };
  photo: string;
  empty?: boolean;
};

const title: React.CSSProperties = { ...hStyle, fontSize: 22 };

// мобільна версія сторінки "про нас" зі структурою ради, складом команди та формою вступу
export default function AboutMobile({
  links,
  team,
}: {
  links: { instagram: string; youtube: string; tiktok: string };
  team: Member[];
}) {
  const dark = useDark();
  const [openModal, setOpenModal] = useState(false);

  return (
    <MPage>
      {/* панель соцмереж */}
      <SocialBar links={links} />

      {/* вступний опис діяльності осм */}
      <h2 style={title}>Організація студентської молоді (самоврядування)</h2>
      <p style={pStyle}>
        — це простір для реалізації сміливих ідей та активного студентського життя.{' '}
        <b>Тут твоя ініціатива, від крутих івентів до корисних проєктів, отримує підтримку</b>
      </p>
      <p style={pStyle}>
        Бути частиною нашої команди — це можливість розвивати навички, працювати над реальними проєктaми та знайти
        однодумців. <b>Ми чекаємо на тих, хто готовий діяти, нестандартно мислити й робити наш коледж кращим.</b>
      </p>
      <p style={pStyle}>
        <b>Це твій шанс розкрити потенціал і творити історію нашого коледжу</b>
      </p>

      <OvalPhoto src={org1} alt="Студенти" align="left" greenW={513} photoW={476} />

      {/* плашка з клікабельною електронною поштою */}
      <a
        href="mailto:organizaciastudentskoimolodi@gmail.com"
        aria-label="Написати на пошту organizaciastudentskoimolodi@gmail.com"
        style={{
          margin: '0 0 0 -16px',
          padding: '14px 22px 14px 18px',
          backgroundColor: GREEN,
          color: MINT,
          borderTopRightRadius: 9999,
          borderBottomRightRadius: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          textDecoration: 'none',
          cursor: 'pointer',
        }}
      >
        <svg viewBox="0 0 57 45" aria-hidden="true" style={{ width: 38, height: 30, flexShrink: 0 }}>
          <path fill={MINT} d="M0 9C0 4 4 0 9 0h.6l18.9 17L47.4 0h.6c5 0 9 4 9 9v36H46V19.5L28.5 35 11 19.5V45H0z" />
        </svg>
        <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <span style={{ ...pStyle, fontSize: 14, fontWeight: 500 }}>Залишилися питання? Надішли нам лист!</span>
          <span
            style={{ ...pStyle, fontSize: 14, fontWeight: 700, color: MINT, overflowWrap: 'anywhere' }}
          >
            organizaciastudentskoimolodi@gmail.com
          </span>
        </div>
      </a>

      {/* блок про організаційну структуру студради */}
      <h2 style={title}>Структура студради ВСП “ХКТФК НТУ “ХПІ”</h2>
      <OvalPhoto src={org2} alt="Структура студради" align="right" greenW={521} photoW={481} />
      <p style={{ ...pStyle, fontWeight: 700 }}>
        Студрада — це команда студентів, яка представляє їхні інтереси, розвиває студентське життя та створює можливості для активної участі
      </p>
      <p style={pStyle}>
        Голова Студради керує роботою команди, координує діяльність та представляє інтереси студентів. Перший заступник Голови
        допомагає в організації роботи, координує завдання та за потреби замінює Голову. Секретар відповідає за документацію,
        протоколи та організаційні питання
      </p>
      <p style={pStyle}>
        Окремі напрями роботи забезпечують міністерства. Кожне має свою сферу діяльності та відповідає за проєкти й заходи: від
        освіти та спорту до культури, інформації й екології
      </p>

      {/* кнопка відкриття модалки для подачі заявки на вступ */}
      <button
        type="button"
        onClick={() => setOpenModal(true)}
        style={{
          alignSelf: 'center',
          maxWidth: '100%',
          boxSizing: 'border-box',
          padding: '16px 30px',
          borderRadius: 9999,
          border: 0,
          backgroundColor: DARK,
          color: MINT,
          cursor: 'pointer',
          fontFamily: UNBOUNDED,
          fontWeight: 500,
          fontSize: 16,
          lineHeight: 1.3,
          textAlign: 'center',
        }}
      >
        Тиць, аби долучитися до нашої спільноти
      </button>

      {/* картки учасників команди з посадою, telegram-тегом та фото */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 4 }}>
        {team.map((m) => (
          <div key={m.role[0] + m.name[1]} data-reveal style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div
                style={{
                  backgroundColor: GREEN,
                  color: MINT,
                  borderRadius: 22,
                  padding: '14px 8px',
                  textAlign: 'center',
                  fontFamily: UNBOUNDED,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 3,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 11.5, lineHeight: 1.25 }}>
                  {m.role.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </div>
                <div style={{ fontWeight: 500, fontSize: 11, lineHeight: 1.25 }}>
                  {m.name.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </div>
              </div>
              {m.tag && <TgTag text={m.tag.text} link={m.tag.link} />}
            </div>

            {/* аватар учасника або силует-заглушка, якщо фото ще немає */}
            <div
              style={{
                width: '44%',
                flexShrink: 0,
                aspectRatio: '1 / 1',
                position: 'relative',
                boxSizing: 'border-box',
                borderRadius: '50%',
                border: `6px solid ${GREEN}`,
                overflow: 'hidden',
                backgroundColor: dark ? NIGHT : MINT,
              }}
            >
              {m.empty ? (
                <>
                  <span style={{ position: 'absolute', left: '33.3%', top: '9.3%', width: '32.9%', height: '32.9%', borderRadius: '50%', backgroundColor: GREEN }} />
                  <span style={{ position: 'absolute', left: '13.5%', top: '51.5%', width: '72.6%', height: '39.7%', borderRadius: '50%', backgroundColor: GREEN }} />
                </>
              ) : (
                <img
                  src={m.photo}
                  alt={`${m.name[0]} ${m.name[1]}`}
                  onError={(e) => {
                    e.currentTarget.style.visibility = 'hidden';
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              )}
            </div>
          </div>
        ))}
      </div>

      {/* модальна форма реєстрації в команду (відправляє заявку через api пропозицій) */}
      {openModal && (
        <MobileRegistrationModal
          title="Форма реєстрації в «ОСМ»"
          confirmText="Я підтверджую надсилання своєї реєстраційної форми в «ОСМ»"
          thanks="Дякуємо за реєстрацію! Незабаром твою форму обов’язково опрацює адміністратор"
          onClose={() => setOpenModal(false)}
          onSubmitData={async (data) => {
            await sendProposal({
              ideaText: `Заявка на вступ до ОСМ: ${data.name} (${data.group})`,
              contactInfo: data.phone,
            });
          }}
        />
      )}
    </MPage>
  );
}
