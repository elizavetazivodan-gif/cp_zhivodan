import React from 'react';
import { useIsMobile } from '../../hooks/useIsMobile';
import DocumentsMobile from '../../mobile/pages_mobile/DocumentsMobile';
import { DPage, Hero, Frame, Line, abs, u, f, titleMedium, DARK, MINT, UNBOUNDED } from '../kitDesktop';

import cat from '../../assets/cat-notebook.png';
import doc1 from '../../assets/doc-statut.jpg';
import doc2 from '../../assets/doc-polozhennya.jpg';
import hero from '../../assets/team-selfie.jpg';

// зовнішні посилання на папку протоколів у sharepoint та установчі документи на google drive
const DOCS_URL = 'https://khctcollege-my.sharepoint.com/personal/a_zalevska_ct-college_net/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fa%5Fzalevska%5Fct%2Dcollege%5Fnet%2FDocuments%2F%D0%A1%D0%A2%D0%A3%D0%94%D0%95%D0%9D%D0%A2%D0%A1%D0%AC%D0%9A%D0%95%20%D0%A1%D0%90%D0%9C%D0%9E%D0%92%D0%A0%D0%AF%D0%94%D0%A3%D0%92%D0%90%D0%9D%D0%9D%D0%AF%2F2026%2D2027%20%D0%BD%2D%D1%80%2F%D0%9F%D0%A0%D0%9E%D0%A2%D0%9E%D0%9A%D0%9E%D0%9B%D0%98%20%D0%97%D0%90%D0%A1%D0%86%D0%94%D0%90%D0%9D%D0%AC&ga=1&share=cgrmDt5dKHihQ639jez0zjNlEgUCYPFi%5F8OM1CDveZ%2DqrmAKgQ&lpmkr=FdC8YoDNE4Y';
const STATUT_URL = 'https://drive.google.com/file/d/1ZPFmnPdSd4GdGKle0b1jmsOcphsaCgFD/view?usp=sharing';
const POLOZHENNYA_URL = 'https://drive.google.com/file/d/1HN9VFsyrTwblb6l-F6agmNBfsRgeWO1e/view?usp=sharing';

// стилі тексту списку нормативних документів і підписів під картками
const docText: React.CSSProperties = { fontFamily: UNBOUNDED, fontWeight: 400, fontSize: f(24), lineHeight: u(29) };
const caption: React.CSSProperties = { width: u(420), margin: 0, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(32), lineHeight: u(40) };

// нумерований пункт списку документів із клікабельним посиланням
const Item = ({ n, href, children }: { n: string; href: string; children: React.ReactNode }) => (
  <div style={{ position: 'relative', paddingLeft: u(37) }}>
    <span style={{ position: 'absolute', left: 0, top: 0 }}>{n}</span>
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>{children}</a>
  </div>
);

// спільні параметри позиціонування та розмірів рамок для прев'ю документів
const DOC_FRAME = { y: 202, w: 420, h: 619, radius: u(60) };

// десктопна версія сторінки "документи і звітність"
function DocumentsDesktop() {
  return (
    <DPage regular height={1860}>
      {/* нижнє фонове фото команди з плавним затуханням */}
      <Hero src={hero} top={960} height={900} />

      {/* заголовок із посиланням на статтю закону та кнопка переходу до звітності */}
      <h1 style={{ ...abs(82, 54), ...titleMedium }}>
        <Line>Наша діяльність здійснюється згідно до ст.</Line>
        <Line>41 Закону Про фахову перед вищу освіту</Line>
      </h1>
      <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" style={{ ...abs(965, 50), width: u(415), height: u(86), borderRadius: u(43), backgroundColor: DARK, color: MINT, textDecoration: 'none', fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(24), lineHeight: u(29), whiteSpace: 'nowrap', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span>Переглянути</span>
        <span>документообіг і звітність</span>
      </a>

      {/* ілюстрація та перелік установчих документів осс */}
      <img src={cat} alt="котик із зошитом" style={{ ...abs(108, 167), width: u(316), height: u(358), objectFit: 'contain', display: 'block' }} />
      <div style={{ ...abs(108, 549.5), ...docText }}>
        <Line>Також ми працюємо згідно до</Line>
        <Line>нормативно-правових</Line>
        <Line>документів:</Line>
        <Item n="1." href={STATUT_URL}>
          <Line>Статут Організації</Line>
          <Line>студентського</Line>
          <Line>самоврядування у ВСП</Line>
          <Line>“ХКТФК НТУ “ХПІ”</Line>
        </Item>
        <Item n="2." href={POLOZHENNYA_URL}>
          <Line>Положення про студентське</Line>
          <Line>самоврядування у ВСП</Line>
          <Line>“ХКТФК НТУ “ХПІ”</Line>
        </Item>
      </div>

      {/* дві клікабельні картки з прев'ю статуту та положення */}
      <Frame src={doc1} alt="статут осс" x={554} href={STATUT_URL} {...DOC_FRAME} />
      <Frame src={doc2} alt="положення про осс" x={1000} href={POLOZHENNYA_URL} {...DOC_FRAME} />
      <p style={{ ...abs(554, 839), ...caption }}>Статут ОСС</p>
      <p style={{ ...abs(1000, 839), ...caption }}>Положення про ОСС</p>
    </DPage>
  );
}

// головний компонент сторінки документів, який перемикає мобільний або десктопний варіант
export default function Documents() {
  return useIsMobile() ? (
    <DocumentsMobile docsUrl={DOCS_URL} statutUrl={STATUT_URL} polozhennyaUrl={POLOZHENNYA_URL} />
  ) : (
    <DocumentsDesktop />
  );
}
