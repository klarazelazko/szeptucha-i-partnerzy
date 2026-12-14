/**
 * Wspólny układ wszystkich stron:
 * pasek dyżuru → nagłówek z menu → treść (<Outlet />) → stopka.
 * <Outlet /> to „dziura”, w którą React Router wstawia aktualny widok.
 */
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import DispatchBar from './DispatchBar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import styles from './RootLayout.module.css';

/**
 * Widoki przestylowane już na ciemny motyw.
 * Pozostałe (szczegóły, formularze…) są jeszcze w jasnej szacie z Lab I
 * – po ich przestylowaniu wystarczy dopisać tu ich adres.
 */
const DARK_PAGES = ['/', '/oferta', '/bestiariusz', '/zgloszenie', '/zgloszenie/potwierdzenie'];

/**
 * Początki adresów, pod którymi WSZYSTKIE podstrony są ciemne,
 * np. /bestiariusz/zmora, /bestiariusz/utopiec (karta istoty dla każdego sluga).
 */
const DARK_PREFIXES = ['/bestiariusz/'];

export default function RootLayout() {
  // Ciemne widoki mają tło „od krawędzi do krawędzi” i same ustalają swoje odstępy
  const { pathname } = useLocation();
  const isDark =
    DARK_PAGES.includes(pathname) || DARK_PREFIXES.some((prefix) => pathname.startsWith(prefix));

  return (
    <div className={styles.shell}>
      <DispatchBar />
      <Header />
      <main className={isDark ? styles.mainDark : styles.main} id="tresc">
        <Outlet />
      </main>
      <Footer />
      {/* Przewija stronę na górę po każdej zmianie trasy */}
      <ScrollRestoration />
    </div>
  );
}
