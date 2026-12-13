/**
 * Nagłówek strony – „przyklejony” u góry podczas przewijania.
 * Sam tylko składa mniejsze komponenty z folderu header/:
 * Logo, MainNav (z NavDropdown), LanguageSwitch, przycisk CTA i MobileNav.
 * Trzyma jedynie stan „czy menu mobilne jest otwarte”.
 */
import { useState } from 'react';
import Logo from './header/Logo.jsx';
import MainNav from './header/MainNav.jsx';
import MobileNav from './header/MobileNav.jsx';
import LanguageSwitch from './header/LanguageSwitch.jsx';
import ButtonLink from '../components/ui/ButtonLink.jsx';
import IconButton from '../components/ui/IconButton.jsx';
import { PRIMARY_CTA } from '../config/navigation.js';
import styles from './Header.module.css';

const MOBILE_NAV_ID = 'mobile-nav';

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const closeMobile = () => setIsMobileOpen(false);

  return (
    <header className={styles.header}>
      <div className={`container-wide ${styles.bar}`}>
        <Logo onClick={closeMobile} />
        <MainNav />

        <div className={styles.actions}>
          <LanguageSwitch />
          <ButtonLink to={PRIMARY_CTA.to} className={styles.cta} onClick={closeMobile}>
            {PRIMARY_CTA.label}
          </ButtonLink>
          <IconButton
            icon={isMobileOpen ? 'close' : 'menu'}
            label={isMobileOpen ? 'Zamknij menu' : 'Otwórz menu'}
            size="lg"
            className={styles.burger}
            aria-expanded={isMobileOpen}
            aria-controls={MOBILE_NAV_ID}
            onClick={() => setIsMobileOpen((open) => !open)}
          />
        </div>
      </div>

      {/* warunkowe renderowanie: menu mobilne istnieje w DOM tylko, gdy jest otwarte */}
      {isMobileOpen && <MobileNav id={MOBILE_NAV_ID} onNavigate={closeMobile} />}
    </header>
  );
}
