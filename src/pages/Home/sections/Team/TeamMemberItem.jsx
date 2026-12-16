import { Link } from 'react-router-dom';
import styles from './TeamMemberItem.module.css';

// OSOBA NA LISCIE ZESPOLU (STRONA GLOWNA); LINK DO /zespol
export default function TeamMemberItem({ name, role, meta, text }) {
  return (
    <li className={styles.item}>
      <div className={styles.head}>
        <h3 className={styles.name}>
          <Link to="/zespol" className={styles.link}>
            {name} — {role}
          </Link>
        </h3>
        <span className={styles.meta}>{meta}</span>
      </div>
      <p className={styles.text}>{text}</p>
    </li>
  );
}
