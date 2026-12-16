import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cx } from '../../utils/classNames.js';
import navStyles from './MainNav.module.css';
import styles from './NavDropdown.module.css';

// ROZWIJANE PODMENU („DLA KLIENTA”): HOVER, KLIK, ESCAPE ZAMYKA
export default function NavDropdown({ label, items }) {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = items.some((item) => pathname.startsWith(item.to)); // podswietlenie, gdy jestesmy na podstronie
  const close = () => setIsOpen(false);

  return (
    <div
      className={styles.dropdown}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={close}
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      {/* klasy z MainNav, zeby wygladal jak reszta menu */}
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
