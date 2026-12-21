import { useState } from 'react';
import { sendApplication } from '../../api/api';
import { useIsMobile } from '../../hooks/useIsMobile';
import EventsMobile from '../../mobile/pages_mobile/EventsMobile';
import {
  DPage, SectionPill, Frame, OvalPhoto, Hero, PillButton, RegistrationModal,
  Line, B, abs, titleBold, bodyStyle,
} from '../kitDesktop';

import event1 from '../../assets/event1.jpg';
import event2 from '../../assets/event2.jpg';
import archive1 from '../../assets/archive1.jpg';
import archive2 from '../../assets/archive2.jpg';
import hero from '../../assets/hero.png';

// назви актуальних заходів для заголовків модального вікна реєстрації
const EVENTS = ['Святкування Нового року', 'Святкування Дня програміста'];

// десктопна версія сторінки "анонси і події" з актуальними івентами, формою реєстрації та архівом
function EventsDesktop() {
  // індекс події, для якої зараз відкрита форма реєстрації (null — модалка закрита)
  const [open, setOpen] = useState<number | null>(null);

  // модальне вікно реєстрації на обрану подію з відправкою заявки в api
  const modal = open !== null && (
    <RegistrationModal
      key={open}
      title={`Форма реєстрації на «${EVENTS[open]}»`}
      confirmText={`Я підтверджую надсилання своєї реєстраційної форми на подію «${EVENTS[open]}»`}
      onClose={() => setOpen(null)}
      onSubmit={({ name, group, phone }) =>
        sendApplication({ announcementId: open + 1, studentFullName: name, group, contact: phone })
      }
    />
  );

  return (
    <DPage height={2500} overlay={modal}>
      {/* нижнє декоративне зображення з плавним затуханням */}
      <Hero src={hero} top={2025} />
      <SectionPill x={199} y={35}>Актуальні події</SectionPill>

      {/* картка першого актуального заходу */}
      <Frame src={event1} alt={EVENTS[0]} x={57} y={189} />
      <h3 style={{ ...abs(535, 180.5), ...titleBold }}>
        <Line>Святкування Нового року у</Line>
        <Line>бомбосховищі НТУ “ХПІ”</Line>
      </h3>
      <div style={{ ...abs(535, 276.5), ...bodyStyle }}>
        <Line><B>29 грудня о 14:00</B> відбудеться святкування Нового року.</Line>
        <Line>На вас чекає новорічна атмосфера, музика, цікаві</Line>
        <Line>конкурси, розваги, спілкування та святковий настрій.</Line>
        <Line>Давайте разом створимо теплі спогади та зустрінемо</Line>
        <Line>Новий рік яскраво! 🎄✨</Line>
      </div>
      <PillButton x={535} y={431} onClick={() => setOpen(0)}>Долучитися</PillButton>

      {/* картка другого актуального заходу */}
      <Frame src={event2} alt={EVENTS[1]} x={64} y={571} />
      <h3 style={{ ...abs(546, 544), ...titleBold }}>
        <Line>Святкування Дня програміста у</Line>
        <Line>бомбосховищі НТУ “ХПІ”</Line>
      </h3>
      <div style={{ ...abs(546, 641.5), ...bodyStyle }}>
        <Line><B>7 січня о 12:00</B> відбудеться святкування</Line>
        <Line>Дня програміста! 💻</Line>
        <Line>На вас чекають командні змагання, веселі конкурси та</Line>
        <Line>можливість перевірити свої навички програмування.</Line>
        <Line>Долучайтеся, щоб весело провести час та відчути</Line>
        <Line>справжню атмосферу ІТ! 🚀</Line>
      </div>
      <PillButton x={542} y={827} onClick={() => setOpen(1)}>Долучитися</PillButton>

      {/* розділ із проведеними раніше заходами */}
      <SectionPill x={191} y={959}>Архів подій</SectionPill>

      {/* перший архівний захід: шаховий турнір */}
      <h3 style={{ ...abs(56, 1183), ...titleBold }}>
        <Line>Турнір з шахів та шашок</Line>
        <Line>у бомбосховищі НТУ “ХПІ”</Line>
      </h3>
      <div style={{ ...abs(56, 1281), ...bodyStyle }}>
        <Line><B>6 грудня 2025 року об 11:00</B> з нагоди Дня Збройних Сил</Line>
        <Line>України в коледжі відбувся патріотичний захід і турнір із шахів</Line>
        <Line>та шашок «Шаховий фронт». Учасники продемонстрували силу</Line>
        <Line>розуму та командний дух.</Line>
        <Line>Дякуємо Збройним Силам України за захист!</Line>
      </div>
      <OvalPhoto src={archive1} alt="Турнір з шахів та шашок" x={823} y={1096} greenW={513} photoW={476} photoAlign="left" />

      {/* другий архівний захід: святкування дня закоханих */}
      <OvalPhoto src={archive2} alt="Святкування Дня Закоханих" x={99} y={1490} greenW={519} photoW={478} photoAlign="right" />
      <h3 style={{ ...abs(668, 1589), ...titleBold }}>
        <Line>Святкування Дня Закоханих</Line>
        <Line>у бомбосховищі НТУ “ХПІ”</Line>
      </h3>
      <div style={{ ...abs(668, 1687), ...bodyStyle }}>
        <Line><B>14 лютого 2025 року о 12:00</B> студенти нашого коледжу</Line>
        <Line>вперше за 3 роки відсвяткували День закоханих!</Line>
        <Line>На учасників чекали цікаві активності, нетворкінг,</Line>
        <Line>валентинки та солодощі. Дякуємо всім, хто долучився</Line>
        <Line>до організації та створив святкову атмосферу 🥰</Line>
      </div>
    </DPage>
  );
}

// головний компонент сторінки подій, який перемикає мобільну або десктопну версію
export default function Events() {
  return useIsMobile() ? <EventsMobile /> : <EventsDesktop />;
}
