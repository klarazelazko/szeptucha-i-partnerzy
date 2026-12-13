/** Logo firmy: nazwa i regiony, link do strony głównej. */
import { Link } from 'react-router-dom';
import styles from './Logo.module.css';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className={styles.logo} onClick={onClick} aria-label="Szeptucha & Partnerzy – strona główna">
      <span className={styles.name}>Szeptucha &amp; Partnerzy</span>
      <span className={styles.region}>PODLASIE · KRAKÓW</span>
    </Link>
  );
}
