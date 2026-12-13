/**
 * Menu główne na szerokich ekranach (od 1024 px).
 * NavLink sam rozpoznaje, czy jego adres pasuje do bieżącego URL,
 * i przekazuje { isActive } – na tej podstawie dokładamy klasę „aktywny”.
 */
import { NavLink } from 'react-router-dom';
import NavDropdown from './NavDropdown.jsx';
import { CLIENT_NAV, MAIN_NAV } from '../../config/navigation.js';
import { cx } from '../../utils/classNames.js';
import styles from './MainNav.module.css';

export default function MainNav() {
  return (
    <nav aria-label="Nawigacja główna" className={styles.nav}>
      {MAIN_NAV.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => cx(styles.link, isActive && styles.active)}
        >
          {item.label}
        </NavLink>
      ))}
      <NavDropdown label={CLIENT_NAV.label} items={CLIENT_NAV.items} />
    </nav>
  );
}
