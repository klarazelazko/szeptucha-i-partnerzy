import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import DispatchBar from './DispatchBar.jsx';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import styles from './RootLayout.module.css'; // CSS Modules: klasy lokalne, styles.shell → unikalna nazwa

// WSPOLNY UKLAD: PASEK DYZURU, NAGLOWEK, TRESC (<Outlet />), STOPKA

export default function RootLayout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className={styles.shell}>
      {/* PASEK DYZURU TYLKO NA STRONIE GLOWNEJ */}
      {isHome && <DispatchBar />}
      <Header />
      <main className={styles.main} id="tresc">
        {/* TU ROUTER WSTAWIA AKTUALNY WIDOK */}
        <Outlet />
      </main>
      <Footer />
      {/* nowa strona → przewija na gore; „wstecz” → wraca do pozycji */}
      <ScrollRestoration />
    </div>
  );
}