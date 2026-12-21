import { useState } from 'react';
import { useTheme } from '../../styles/theme';
import { sendProposal } from '../../api/api';
import { useIsMobile } from '../../hooks/useIsMobile';
import AboutMobile from '../../mobile/pages_mobile/AboutMobile';
import {
  DPage, OvalPhoto, RegistrationModal, Line, B, abs, u, f, titleBold, bodyStyle,
  GREEN, DARK, MINT, NIGHT, UNBOUNDED,
} from '../kitDesktop';

import org1 from '../../assets/org1.jpg';
import org2 from '../../assets/org2.jpg';
import liza from '../../assets/liza.jpg';
import glib from '../../assets/glib.jpg';
import illya from '../../assets/illya.jpg';
import katya from '../../assets/katya.jpg';
import dasha from '../../assets/dasha.jpg';
import lina from '../../assets/lina.jpg';
import nastya from '../../assets/nastya.jpg';

// офіційні посилання на соцмережі студентського самоврядування
const LINKS = {
  instagram: 'https://www.instagram.com/osm.khctfc?igsh=MWVhd2cxaGd4azl5bQ==',
  youtube: 'https://youtube.com/@osmvsphktfkntuhpi?si=SlbKrB_a5GDu48Ck',
  tiktok: 'https://www.tiktok.com/@hktfcollege?_t=8r5LRcxbXpW&_r=1',
};

// координати та дані учасника команди на десктопному макеті
type Member = {
  x: number;
  y: number;
  role: [string, string];
  name: [string, string];
  tag?: { x: number; y: number; text: string; link: string };
  circle: { x: number; y: number };
  photo: string;
  empty?: boolean;
};

// формує об'єкт telegram-тегу та посилання за нікнеймом
const tg = (x: number, y: number, nick: string) => ({ x, y, text: `@${nick}`, link: `https://t.me/${nick}` });

// список керівництва та міністрів осм із позиціями елементів на сторінці
const TEAM: Member[] = [
  { x: 54, y: 1413, role: ['Голова студентського', 'самоврядування'], name: ['Єлизавета', 'ЖИВОДАН'], tag: tg(54, 1563, 'calgreddi'), circle: { x: 436, y: 1384 }, photo: liza },
  { x: 740, y: 1444, role: ['Перша заступниця', 'Голови'], name: ['Поки', 'відсутня'], circle: { x: 1128, y: 1384 }, photo: '', empty: true },
  { x: 61, y: 1690, role: ['Секретар', 'ОСМ'], name: ['Гліб', 'ЄГОРОВ'], tag: tg(61, 1840, 'hlibye'), circle: { x: 447, y: 1668 }, photo: glib },
  { x: 746, y: 1691, role: ['Міністр внутрішніх', 'справ'], name: ['Ілля', 'КОСТЕНЮК'], tag: tg(746, 1841, 'exnernity'), circle: { x: 1127, y: 1668 }, photo: illya },
  { x: 61, y: 1972, role: ['Міністерка довкілля', 'і природних ресурсів'], name: ['Катерина', 'ТРЕСНИЦЬКА'], tag: tg(61, 2122, 'k_tresnickaya'), circle: { x: 457, y: 1949 }, photo: katya },
  { x: 739, y: 1970, role: ['Міністерка культури', 'і цифрової політики'], name: ['Дар’я', 'МІРОШНИЧЕНКО'], tag: tg(746, 2120, 'darmiro'), circle: { x: 1139, y: 1938 }, photo: dasha },
  { x: 61, y: 2252, role: ['В.О. Міністерки освіти', 'і студентських справ'], name: ['Ангеліна', 'ЧЕТВЕРІКОВА'], tag: tg(68, 2405, 'linochka2213'), circle: { x: 457, y: 2218 }, photo: lina },
  { x: 746, y: 2253, role: ['Міністерка', 'молоді та спорту'], name: ['Анастасія', 'ВОЛОШ'], tag: tg(746, 2406, 'A_n_a_s_t_a_s_i_o_n'), circle: { x: 1138, y: 2217 }, photo: nastya },
];

// конфігурація іконок соцмереж у верхній капсулі
const SOCIAL = [
  { left: 320, bg: DARK, label: 'Instagram', href: LINKS.instagram, box: '0 0 56 56', size: 56, glyph: (
    <>
      <rect width="56" height="56" rx="14" fill={MINT} />
      <circle cx="28" cy="28" r="11" fill="none" stroke={DARK} strokeWidth="5" />
      <circle cx="43" cy="13" r="3.2" fill={DARK} />
    </>
  ) },
  { left: 466, bg: MINT, label: 'YouTube', href: LINKS.youtube, box: '0 0 71 50', size: 71, glyph: (
    <>
      <rect width="71" height="50" rx="15" fill={DARK} />
      <path d="M28 14.5v21L46.5 25z" fill={MINT} />
    </>
  ) },
  { left: 614, bg: DARK, label: 'TikTok', href: LINKS.tiktok, box: '0 0 24 24', size: 54, glyph: (
    <path fill={MINT} d="M12.525.02c1.31-.02 2.61-.01 3.91.04.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.24-1.76.15-3.58 1.15-5.09 1.25-1.9 3.42-3.13 5.73-3.23l.03 4.17c-1.34.02-2.58.74-3.26 1.88-.34.56-.54 1.23-.55 1.89-.01 1.05.41 2.08 1.16 2.82.91.9 2.29 1.28 3.56.96 1.26-.31 2.29-1.28 2.65-2.54.17-.61.22-1.25.21-1.88-.04-4.83-.01-9.67-.03-14.5z" />
  ) },
];

// десктопна версія сторінки "про нас" з фіксованою сіткою координат під макет
function AboutDesktop() {
  const [open, setOpen] = useState(false);

  // модальне вікно вступу до осм; відправляє заявку як пропозицію в api
  const modal = open && (
    <RegistrationModal
      scroll
      title="Форма реєстрації в «ОСМ»"
      confirmText="Я підтверджую надсилання своєї реєстраційної форми в «ОСМ»"
      onClose={() => setOpen(false)}
      onSubmit={async ({ name, group, phone }) => {
        try {
          await sendProposal({ ideaText: `Заявка на вступ до ОСМ: ${name} (${group})`, contactInfo: phone });
        } catch {
          throw new Error('не вдалося зберегти заявку. перевірте підключення до сервера.');
        }
      }}
    />
  );

  return (
    <DPage height={2493} overlay={modal}>
      {/* верхня капсула з посиланнями на соцмережі */}
      <div style={{ ...abs(196, 35), width: u(1057), height: u(82), borderRadius: 9999, backgroundColor: GREEN }}>
        {SOCIAL.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} style={{ ...abs(s.left, 0), width: u(115), height: u(82), borderRadius: 9999, backgroundColor: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox={s.box} aria-hidden="true" style={{ width: u(s.size), height: u(s.label === 'YouTube' ? 50 : s.size) }}>{s.glyph}</svg>
          </a>
        ))}
      </div>

      {/* вступний блок про діяльність студентського самоврядування */}
      <h2 style={{ ...abs(104, 194), ...titleBold }}>
        <Line>Організація студентської</Line>
        <Line>молоді (самоврядування)</Line>
      </h2>
      <div style={{ ...abs(104, 291), ...bodyStyle }}>
        <Line>— це простір для реалізації сміливих ідей та активного</Line>
        <Line>студентського життя. <B>Тут твоя ініціатива, від крутих івентів</B></Line>
        <Line><B>до корисних проєктів, отримує підтримку</B></Line>
      </div>
      <div style={{ ...abs(104, 392), ...bodyStyle }}>
        <Line>Бути частиною нашої команди — це можливість розвивати</Line>
        <Line>навички, працювати над реальними проєктами та знайти</Line>
        <Line>однодумців. <B>Ми чекаємо на тих, хто готовий діяти,</B></Line>
        <Line><B>нестандартно мислити й робити наш коледж кращим.</B></Line>
      </div>
      <div style={{ ...abs(106, 523), ...bodyStyle }}>
        <Line><B>Це твій шанс розкрити потенціал і</B></Line>
        <Line><B>творити історію нашого коледжу</B></Line>
      </div>
      <OvalPhoto hideBroken src={org1} alt="Студенти" x={871} y={178} greenW={513} photoW={476} photoAlign="left" />

      {/* бічна плашка швидкого зв'язку через електронну пошту */}
      <a href="mailto:organizaciastudentskoimolodi@gmail.com" aria-label="Написати на пошту organizaciastudentskoimolodi@gmail.com" style={{ ...abs(0, 611), width: u(810), height: u(82), backgroundColor: GREEN, borderTopRightRadius: 9999, borderBottomRightRadius: 9999, textDecoration: 'none', display: 'block' }}>
        <svg viewBox="0 0 57 45" aria-hidden="true" style={{ ...abs(27, 19), width: u(57), height: u(45) }}>
          <path fill={MINT} d="M0 9C0 4 4 0 9 0h.6l18.9 17L47.4 0h.6c5 0 9 4 9 9v36H46V19.5L28.5 35 11 19.5V45H0z" />
        </svg>
        <div style={{ ...abs(115, 12.5), ...bodyStyle, color: MINT, fontWeight: 500 }}>
          <Line>Залишилися питання?</Line>
          <Line>Надішли нам лист!</Line>
        </div>
        <div style={{ ...abs(405, 12.5), ...bodyStyle, color: MINT, fontWeight: 700 }}>
          <Line>organizaciastudentskoimolodi</Line>
          <Line>@gmail.com</Line>
        </div>
      </a>

      {/* опис структури студради та обов'язків ключових ролей */}
      <OvalPhoto hideBroken src={org2} alt="Структура студради" x={59} y={803} greenW={521} photoW={481} photoAlign="right" />
      <h2 style={{ ...abs(641, 712), ...titleBold }}>
        <Line>Структура студради</Line>
        <Line>ВСП “ХКТФК НТУ “ХПІ”</Line>
      </h2>
      <div style={{ ...abs(636, 805.5), ...bodyStyle, fontWeight: 700 }}>
        <Line>Студрада — це команда студентів, яка представляє їхні</Line>
        <Line>інтереси, розвиває студентське життя та створює</Line>
        <Line>можливості для активної участі</Line>
      </div>
      <div style={{ ...abs(637, 906.5), ...bodyStyle }}>
        <Line>Голова Студради керує роботою команди, координує</Line>
        <Line>діяльність та представляє інтереси студентів.</Line>
        <Line>Перший заступник Голови допомагає в організації роботи,</Line>
        <Line>координує завдання та за потреби замінює Голову.</Line>
        <Line>Секретар відповідає за документацію, протоколи та</Line>
        <Line>організаційні питання</Line>
      </div>
      <div style={{ ...abs(641, 1100.5), ...bodyStyle }}>
        <Line>Окремі напрями роботи забезпечують міністерства. Кожне</Line>
        <Line>має свою сферу діяльності та відповідає за проєкти й заходи:</Line>
        <Line>від освіти та спорту до культури, інформації й екології</Line>
      </div>

      {/* кнопка відкриття форми реєстрації до команди */}
      <button type="button" onClick={() => setOpen(true)} style={{ ...abs(320, 1265), width: u(782), height: u(88), borderRadius: 9999, backgroundColor: DARK, color: MINT, border: 0, cursor: 'pointer', fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(28), whiteSpace: 'nowrap', paddingLeft: u(40), paddingRight: u(56), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Тиць, аби долучитися до нашої спільноти
      </button>

      {/* рендер карток усіх членів ради */}
      {TEAM.map((m) => <TeamMember key={m.role[0] + m.name[1]} m={m} />)}
    </DPage>
  );
}

// рендерить картку учасника команди, telegram-тег та круглий аватар за заданими координатами
function TeamMember({ m }: { m: Member }) {
  const [dark] = useTheme();
  const dot = (x: number, y: number, w: number, h: number) => (
    <span style={{ ...abs(x, y), width: u(w), height: u(h), borderRadius: '50%', backgroundColor: GREEN }} />
  );

  return (
    <>
      {/* плашка з посадою та прізвищем/ім'ям учасника */}
      <div style={{ ...abs(m.x, m.y), width: u(368), height: u(139), borderRadius: u(32), backgroundColor: GREEN, color: MINT, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ fontFamily: UNBOUNDED, fontWeight: 700, fontSize: f(24), lineHeight: u(29) }}>
          <Line>{m.role[0]}</Line>
          <Line>{m.role[1]}</Line>
        </div>
        <div style={{ fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(22), lineHeight: u(28), marginTop: u(3) }}>
          <Line>{m.name[0]}</Line>
          <Line>{m.name[1]}</Line>
        </div>
      </div>

      {/* кнопка-посилання на telegram учасника, якщо він вказаний */}
      {m.tag && (
        <a href={m.tag.link} target="_blank" rel="noopener noreferrer" aria-label={`Telegram: ${m.tag.text}`} style={{ ...abs(m.tag.x, m.tag.y), width: u(368), height: u(46), textDecoration: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: 9999, backgroundColor: DARK }} />
          <div style={{ ...abs(62, 0), width: u(306), height: u(46), borderRadius: 9999, backgroundColor: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(20), color: MINT, whiteSpace: 'nowrap' }}>
            {m.tag.text}
          </div>
          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ ...abs(14, 8), width: u(32), height: u(30) }}>
            <path fill={MINT} d="M21.9 2.6 1.8 10.4c-.8.3-.8 1.4 0 1.6l5 1.6 1.9 5.9c.2.6 1 .8 1.4.3l2.8-2.6 5 3.7c.6.4 1.4.1 1.6-.6l3.3-16.2c.2-.8-.5-1.4-1.2-1.1zM8.4 13.1l9.6-6-7.4 7.2-.3 3.3z" />
          </svg>
        </a>
      )}

      {/* круглий аватар або силует-заглушка для вакантної посади */}
      <div style={{ ...abs(m.circle.x, m.circle.y), width: u(257), height: u(257), borderRadius: '50%', border: `${u(10)} solid ${GREEN}`, boxSizing: 'border-box', overflow: 'hidden', backgroundColor: dark ? NIGHT : MINT }}>
        {m.empty ? (
          <>
            {dot(79, 22, 78, 78)}
            {dot(32, 122, 172, 94)}
          </>
        ) : (
          <img src={m.photo} alt={`${m.name[0]} ${m.name[1]}`} onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        )}
      </div>
    </>
  );
}

// головний компонент сторінки "про нас", що обирає мобільну або десктопну версію
export default function About() {
  return useIsMobile() ? <AboutMobile links={LINKS} team={TEAM} /> : <AboutDesktop />;
}
