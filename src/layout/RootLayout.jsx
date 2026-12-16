import { Outlet, ScrollRestoration, useLocation, useMatches } from 'react-router-dom';
import DispatchBar from './DispatchBar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import styles from './RootLayout.module.css'; // CSS Modules: klasy lokalne, styles.shell → unikalna nazwa

// Wspólny układ: pasek dyżuru, nagłówek, treść (<Outlet />), stopka

// adresy z ciemnym tłem
const DARK_PAGES = ['/', '/oferta', '/bestiariusz', '/zgloszenie', '/zgloszenie/potwierdzenie', '/szkola', '/zespol'];

// ciemne tło też dla podstron, np. /oferta/zmora
const DARK_PREFIXES = ['/bestiariusz/', '/oferta/'];

export default function RootLayout() {
  const { pathname } = useLocation();
  // useMatches(): wszystkie trasy pasujące do adresu; handle.dark ustawia np. 404 w router.jsx
  const matches = useMatches();
  const isDark =
    DARK_PAGES.includes(pathname) ||
    DARK_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    matches.some((match) => match.handle?.dark);

  const isHome = pathname === '/';

  return (
    <div className={styles.shell}>
      {/* pasek dyżuru tylko na stronie głównej */}
      {isHome && <DispatchBar />}
      <Header />
      <main className={isDark ? styles.mainDark : styles.main} id="tresc">
        {/* tu router wstawia aktualny widok */}
        <Outlet />
      </main>
      <Footer />
      {/* nowa strona → przewija na górę; „wstecz” → wraca do pozycji */}
      <ScrollRestoration />
    </div>
  );
}