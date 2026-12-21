import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import About from './desktop/pages_desktop/About';
import Events from './desktop/pages_desktop/Events';
import Volunteering from './desktop/pages_desktop/Volunteering';
import Proposals from './desktop/pages_desktop/Proposals';
import Documents from './desktop/pages_desktop/Documents';
import Polls from './desktop/pages_desktop/Polls';
import Faq from './desktop/pages_desktop/Faq';
import Account from './desktop/pages_desktop/Account';
import { MINT, DARK } from './styles/styles';

// таблиця маршрутів застосунку: зіставляє url-шлях із потрібною сторінкою
const ROUTES = [
  { path: '/', Page: About },
  { path: '/about', Page: About },
  { path: '/events', Page: Events },
  { path: '/volunteering', Page: Volunteering },
  { path: '/proposals', Page: Proposals },
  { path: '/documents', Page: Documents },
  { path: '/polls', Page: Polls },
  { path: '/faq', Page: Faq },
  { path: '/acc', Page: Account },
];

// кореневий компонент застосунку: спільна шапка та перемикання сторінок за маршрутом
export default function App() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: MINT, color: DARK }}>
      {/* верхня навігаційна панель, що залишається спільною для всіх розділів */}
      <Header />

      {/* динамічна область контенту: рендерить лише компонент поточної сторінки */}
      <Routes>
        {ROUTES.map(({ path, Page }) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
      </Routes>
    </div>
  );
}
