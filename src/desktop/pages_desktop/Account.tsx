import { useIsMobile } from '../../hooks/useIsMobile';
import AccountMobile from '../../mobile/pages_mobile/AccountMobile';
import { DPage, Line, abs, u, f, GREEN, MINT, UNBOUNDED } from '../kitDesktop';
import cat from '../../assets/cat-helmet.png';

// десктопна версія сторінки-заглушки для розділу особистого кабінету
function AccountDesktop() {
  return (
    <DPage compact regular height={515}>
      {/* ілюстрація котика у касці */}
      <img src={cat} alt="Котик у касці з викруткою" style={{ ...abs(115, 20), width: u(410), height: u(478), objectFit: 'contain', display: 'block', pointerEvents: 'none' }} />
      {/* плашка-заголовок */}
      <h1 style={{ ...abs(670, 56), width: u(202), height: u(76), margin: 0, borderRadius: 9999, backgroundColor: GREEN, color: MINT, fontFamily: UNBOUNDED, fontWeight: 700, fontSize: f(44), lineHeight: 1, whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        ОЙ!
      </h1>
      {/* інформаційна картка про перенесення авторизації на етап дипломного проєкту */}
      <div style={{ ...abs(623, 156), width: u(685), height: u(275), boxSizing: 'border-box', borderRadius: u(72), backgroundColor: GREEN, color: MINT }}>
        <div style={{ ...abs(48, 28), fontFamily: UNBOUNDED, fontWeight: 500, fontSize: f(38), lineHeight: u(44) }}>
          <Line>Вхід тимчасово</Line>
          <Line>недоступний... Ця функція</Line>
          <Line>буде розблокована для</Line>
          <Line>презентації дипломного</Line>
          <Line>проєкту!</Line>
        </div>
      </div>
    </DPage>
  );
}

// головний компонент сторінки акаунту, що перемикає мобільну та десктопну версії
export default function Account() {
  return useIsMobile() ? <AccountMobile /> : <AccountDesktop />;
}
