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

export default function RootLayout() {
  // Strona główna ma sekcje „od krawędzi do krawędzi”, więc nie dostaje odstępów wokół treści
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className={styles.shell}>
      <DispatchBar />
      <Header />
      <main className={isHome ? styles.mainFull : styles.main} id="tresc">
        <Outlet />
      </main>
      <Footer />
      {/* Przewija stronę na górę po każdej zmianie trasy */}
      <ScrollRestoration />
    </div>
  );
}
