import { Outlet, ScrollRestoration, useLocation, useMatches } from 'react-router-dom';
import DispatchBar from './DispatchBar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import styles from './RootLayout.module.css'; // CSS Modules: klasy lokalne, styles.shell → unikalna nazwa

// WSPOLNY UKLAD: PASEK DYZURU, NAGLOWEK, TRESC (<Outlet />), STOPKA

// ADRESY Z CIEMNYM TLEM
const DARK_PAGES = ['/', '/oferta', '/bestiariusz', '/zgloszenie', '/zgloszenie/potwierdzenie', '/szkola', '/zespol'];

// CIEMNE TLO TEZ DLA PODSTRON, NP. /oferta/zmora
const DARK_PREFIXES = ['/bestiariusz/', '/oferta/'];

export default function RootLayout() {
  const { pathname } = useLocation();
  // useMatches(): wszystkie trasy pasujace do adresu; handle.dark ustawia np. 404 w router.jsx
  const matches = useMatches();
  const isDark =
    DARK_PAGES.includes(pathname) ||
    DARK_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    matches.some((match) => match.handle?.dark);

  const isHome = pathname === '/';

  return (
    <div className={styles.shell}>
      {/* PASEK DYZURU TYLKO NA STRONIE GLOWNEJ */}
      {isHome && <DispatchBar />}
      <Header />
      <main className={isDark ? styles.mainDark : styles.main} id="tresc">
        {/* TU ROUTER WSTAWIA AKTUALNY WIDOK */}
        <Outlet />
      </main>
      <Footer />
      {/* nowa strona → przewija na gore; „wstecz” → wraca do pozycji */}
      <ScrollRestoration />
    </div>
  );
}