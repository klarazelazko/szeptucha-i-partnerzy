import { NavLink } from 'react-router-dom';
import NavDropdown from './NavDropdown.jsx';
import { CLIENT_NAV, MAIN_NAV } from '../../config/navigation.js';
import { cx } from '../../utils/classNames.js';
import styles from './MainNav.module.css';

// MENU GLOWNE NA DESKTOPIE (OD 1024 PX)
export default function MainNav() {
  return (
    <nav aria-label="Nawigacja główna" className={styles.nav}>
      {MAIN_NAV.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => cx(styles.link, isActive && styles.active)} // NavLink sam podaje isActive
        >
          {item.label}
        </NavLink>
      ))}
      <NavDropdown label={CLIENT_NAV.label} items={CLIENT_NAV.items} />
    </nav>
  );
}
