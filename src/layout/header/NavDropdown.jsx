import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cx } from '../../utils/classNames.js';
import navStyles from './MainNav.module.css';
import styles from './NavDropdown.module.css';

// Rozwijane podmenu („Dla klienta”): hover, klik, Escape zamyka
export default function NavDropdown({ label, items }) {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = items.some((item) => pathname.startsWith(item.to)); // podświetlenie, gdy jesteśmy na podstronie
  const close = () => setIsOpen(false);

  return (
    <div
      className={styles.dropdown}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={close}
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      {/* klasy z MainNav, żeby wyglądał jak reszta menu */}
      <button
        type="button"
        className={cx(navStyles.link, styles.trigger, isActive && navStyles.active)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={() => setIsOpen((open) => !open)}
      >
        {label}
      </button>

      {isOpen && (
        <div className={styles.panel}>
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className={styles.item} onClick={close}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
