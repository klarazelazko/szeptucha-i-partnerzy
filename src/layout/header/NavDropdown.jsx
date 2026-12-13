/**
 * Rozwijane podmenu (np. „Dla klienta”).
 * - otwiera się po najechaniu myszą albo kliknięciu (działa też z klawiatury),
 * - zamyka się po wyborze pozycji, po zjechaniu myszą i klawiszem Escape,
 * - przycisk jest podświetlony, gdy jesteśmy na którejś z jego podstron.
 */
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { cx } from '../../utils/classNames.js';
import navStyles from './MainNav.module.css';
import styles from './NavDropdown.module.css';

export default function NavDropdown({ label, items }) {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = items.some((item) => pathname.startsWith(item.to));
  const close = () => setIsOpen(false);

  return (
    <div
      className={styles.dropdown}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={close}
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      {/* przycisk wygląda jak pozostałe linki menu – używamy ich klas */}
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
