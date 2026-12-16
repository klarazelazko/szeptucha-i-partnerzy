/**
 * Wspólny układ wszystkich stron:
 * pasek dyżuru (tylko strona główna) → nagłówek z menu → treść (<Outlet />) → stopka.
 * <Outlet /> to „dziura”, w którą React Router wstawia aktualny widok.
 */
import { Outlet, ScrollRestoration, useLocation, useMatches } from 'react-router-dom';
import DispatchBar from './DispatchBar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import styles from './RootLayout.module.css';

const DARK_PAGES = ['/', '/oferta', '/bestiariusz', '/zgloszenie', '/zgloszenie/potwierdzenie', '/szkola', '/zespol'];

const DARK_PREFIXES = ['/bestiariusz/', '/oferta/'];

export default function RootLayout() {
  const { pathname } = useLocation();
  // useMatches() zwraca wszystkie trasy pasujące do adresu – sprawdzamy, czy któraś
  // sama prosi o ciemne tło przez handle.dark (tak robi strona 404)
  const matches = useMatches();
  const isDark =
    DARK_PAGES.includes(pathname) ||
    DARK_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    matches.some((match) => match.handle?.dark);

  // ZMIANA 1: pasek dyżuru pokazujemy tylko na stronie głównej
  const isHome = pathname === '/';

  return (
    <div className={styles.shell}>
      {/* ZMIANA 2: renderowanie warunkowe, pasek tylko gdy isHome jest true */}
      {isHome && <DispatchBar />}
      <Header />
      <main className={isDark ? styles.mainDark : styles.main} id="tresc">
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}