import React, { useState } from 'react';
import { sendApplication } from '../../api/api';
import { useIsMobile } from '../../hooks/useIsMobile';
import VolunteeringMobile from '../../mobile/pages_mobile/VolunteeringMobile';
import {
  DPage, SectionPill, Frame, OvalPhoto, Hero, PillButton, RegistrationModal,
  Line, B, abs, u, f, titleMedium, bodyStyle, GREEN, MINT, UNBOUNDED, ONEST,
} from '../kitDesktop';

import kitten from '../../assets/kitten.jpeg';
import fund1 from '../../assets/fund1.jpg';
import fund2 from '../../assets/fund2.jpeg';
import fund3 from '../../assets/fund3.jpeg';
import fund4 from '../../assets/fund4.png';
import fund5 from '../../assets/fund5.png';
import archive from '../../assets/archive-shelter.jpg';
import hero from '../../assets/horses.jpg';

// назва поточної волонтерської ініціативи та її id у таблиці анонсів/ініціатив у бд
const INITIATIVE_NAME = 'Допоможімо безпритульним котикам';
const INITIATIVE_ANNOUNCEMENT_ID = 3; 

// масив благодійних фондів із координатами елементів на десктопному макеті та зовнішніми посиланнями
const FUNDS = [
  { img: fund1, alt: 'Фонд «Повернись живим»', circle: [66, 608], name: [82, 844], text: [75, 946], btn: 54,
    title: ['Фонд', '“Повернись', 'живим”'],
    lines: ['Фонд', 'допомоги', 'військовим та', 'волонтерам', 'на території', 'ведення', 'активних', 'бойових дій'],
    href: 'https://savelife.in.ua/' },
  { img: fund2, alt: 'Фонд Сергія Притули', circle: [331, 608], name: [367, 844], text: [368, 946], btn: 330,
    title: ['Фонд', 'Сергія', 'Притули'],
    lines: ['Фонд', 'забезпечення', 'СОУ та', 'допомоги', 'цивільним на', 'деокупованих і', 'прифронтових', 'територіях'],
    href: 'https://prytulafoundation.org/about?gad_source=1&gad_campaignid=22705077303&gbraid=0AAAAAqGbiEhHnW3ieC4A01M31rhNtIic3&gclid=CjwKCAiAkrbXBhB2EiwA2y1E3qdbew_bCZb3733sFbQlJYoc-YQ9cZzRnwTcG7lcoHeGx33O_u8qyxoCk-wQAvD_BwE' },
  { img: fund3, alt: 'Фонд «Спільнота Стеренка»', circle: [601, 608], name: [639, 850], text: [638, 946], btn: 611,
    title: ['Фонд', '“Спільнота', 'Стеренка”'],
    lines: ['Фонд', 'забезпечення', 'СБУ', 'безпілотними', 'технологіями,', 'ударними FPV-', 'дронами та з/п', 'ворожим БПЛА'],
    href: 'https://www.sternenkofund.org/' },
  { img: fund4, alt: 'Фонд «Армія SOS»', circle: [866, 608], name: [912, 842], text: [906, 943], btn: 895,
    title: ['Фонд', '“Армія', 'SOS”'],
    lines: ['Фонд автоматизації', 'управління', 'військами,', 'повітряної', 'розвідки та', 'технічного', 'переоснащення', 'підрозділів'],
    href: 'https://armysos.com.ua/uk/' },
  { img: fund5, alt: 'Фонд «Razom for Ukraine»', circle: [1140, 600], name: [1181, 836], text: [1183, 946], btn: 1164,
    title: ['Фонд', '“Razom for', 'Ukraine”'],
    lines: ['Фонд', 'забезпечення', 'тех.', 'медициною,', 'засобами', 'зв’язку та іншим', 'обладнанням', 'для медиків'],
    href: 'https://www.razomforukraine.org/ua/home_ua/' },
];

// локальні стилі заголовків та описів фондів
const fundName: React.CSSProperties = { margin: 0, fontFamily: UNBOUNDED, fontWeight: 700, fontSize: f(20), lineHeight: u(31) };
const fundText: React.CSSProperties = { fontFamily: ONEST, fontWeight: 400, fontSize: f(26), lineHeight: u(33) };

// десктопна версія сторінки "волонтерство та ініціативи"
function VolunteeringDesktop() {
  const [open, setOpen] = useState(false);

  // модальне вікно реєстрації на волонтерську ініціативу з відправкою заявки в api
  const modal = open && (
    <RegistrationModal
      wrap
      thanksBg={GREEN}
      title={`Форма реєстрації на ініціативу «${INITIATIVE_NAME}»`}
      confirmText={`Я підтверджую надсилання своєї реєстраційної форми на ініціативу «${INITIATIVE_NAME}»`}
      onClose={() => setOpen(false)}
      onSubmit={({ name, group, phone }) =>
        sendApplication({ announcementId: INITIATIVE_ANNOUNCEMENT_ID, studentFullName: name, group, contact: phone })
      }
    />
  );

  return (
    <DPage height={2479} overlay={modal}>
      {/* нижній декоративний банер із плавним затуханням */}
      <Hero src={hero} top={2004} />

      {/* блок поточної волонтерської ініціативи та кнопка запису */}
      <h1 style={{ ...abs(77, 55), ...titleMedium }}>
        <Line>Наразі іде набір лише на одну волонтерську ініціативу</Line>
      </h1>
      <Frame src={kitten} alt={INITIATIVE_NAME} x={99} y={139} />
      <h3 style={{ ...abs(577, 128), ...titleMedium }}>
        <Line>Допоможімо безпритульним</Line>
        <Line>котикам! 🐱</Line>
      </h3>
      <div style={{ ...abs(577, 223), ...bodyStyle }}>
        <Line>Ми вже зібрали кошти на корм для котиків, які не мають</Line>
        <Line>власного дому та перебувають у притулку в Харкові.</Line>
        <Line>Тепер шукаємо охочих, які готові поїхати разом із нами,</Line>
        <Line>щоб закупити корм і подарувати пухнастикам трохи</Line>
        <Line>турботи.</Line>
      </div>
      <PillButton x={577} y={381} w={280} onClick={() => setOpen(true)}>Долучитися</PillButton>

      {/* підзаголовок перед сіткою благодійних фондів */}
      <div style={{ ...abs(70, 509), fontFamily: ONEST, fontWeight: 700, fontSize: f(25), lineHeight: u(33) }}>
        <Line>Також трохи нижче ми підготували декілька фондів, до яких ви можете</Line>
        <Line>долучитися та підтримати важливі ініціативи 💚</Line>
      </div>

      {/* рендеримо картки фондів: круглий логотип, назва, опис і кнопка переходу */}
      {FUNDS.map((d) => (
        <React.Fragment key={d.alt}>
          <Frame src={d.img} alt={d.alt} x={d.circle[0]} y={d.circle[1]} w={219} h={220} border={8} radius="50%" />
          <h3 style={{ ...abs(d.name[0], d.name[1]), ...fundName }}>
            {d.title.map((l) => <Line key={l}>{l}</Line>)}
          </h3>
          <div style={{ ...abs(d.text[0], d.text[1]), ...fundText }}>
            {d.lines.map((l) => <Line key={l}>{l}</Line>)}
          </div>
          <a href={d.href} target="_blank" rel="noopener noreferrer" style={{ ...abs(d.btn, 1232), width: u(241), height: u(70), borderRadius: 9999, backgroundColor: GREEN, color: MINT, fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(24), lineHeight: u(30), whiteSpace: 'nowrap', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}>
            <span>Долучитися</span>
            <span>до зборів</span>
          </a>
        </React.Fragment>
      ))}

      {/* розділ архіву звітів про завершені збори */}
      <SectionPill x={223} y={1338}>Архів зборів</SectionPill>
      <h3 style={{ ...abs(90, 1531), ...titleMedium }}>
        <Line>Збір для притулку</Line>
        <Line>тварин у м. Змієві</Line>
      </h3>
      <div style={{ ...abs(90, 1629), ...bodyStyle }}>
        <Line>Завдяки спільним зусиллям вдалося зібрати необхідну</Line>
        <Line>допомогу для притулку. <B>19 листопада 2025 року</B> Катерина</Line>
        <Line>Тресницька особисто відвідала притулок та передала</Line>
        <Line>зібраний корм і допомогу тваринам.</Line>
        <Line>Дякуємо всім студентам і викладачам, які долучилися до</Line>
        <Line>збору, підтримали його та допомогли зробити добру</Line>
        <Line>справу! 🐾</Line>
      </div>
      <OvalPhoto src={archive} alt="Збір для притулку тварин у м. Змієві" x={853} y={1475} greenW={514} photoW={477} photoAlign="left" />
    </DPage>
  );
}

// головний компонент сторінки волонтерства, що перемикає мобільний або десктопний варіант
export default function Volunteering() {
  return useIsMobile() ? <VolunteeringMobile /> : <VolunteeringDesktop />;
}
