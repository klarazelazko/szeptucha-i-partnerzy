/**
 * Menu na wąskich ekranach (poniżej 1024 px): wszystkie pozycje jedna pod drugą.
 * Rodzic (Header) decyduje, czy menu jest widoczne, i przekazuje onNavigate,
 * żeby zamknąć menu po wyborze pozycji.
 */
import { NavLink } from 'react-router-dom';
import { CLIENT_NAV, MAIN_NAV } from '../../config/navigation.js';
import styles from './MobileNav.module.css';

const ALL_ITEMS = [...MAIN_NAV, ...CLIENT_NAV.items];

export default function MobileNav({ id, onNavigate }) {
  return (
    <nav id={id} aria-label="Nawigacja mobilna" className={styles.mobile}>
      <div className="container-wide">
        {ALL_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} className={styles.link} onClick={onNavigate}>
            {item.label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
