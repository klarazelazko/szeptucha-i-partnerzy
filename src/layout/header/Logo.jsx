/** Logo firmy: znak graficzny + nazwa i regiony, link do strony głównej. */
import { Link } from 'react-router-dom';
import styles from './Logo.module.css';

export default function Logo({ onClick }) {
  return (
    <Link to="/" className={styles.logo} onClick={onClick} aria-label="Szeptucha & Partnerzy – strona główna">
      {/* alt="" – obrazek jest ozdobny, nazwę podaje aria-label linku */}
      <img src="/images/logo.png" alt="" className={styles.image} />

      {/* Dotychczasowy tekst, zgrupowany w kolumnę obok obrazka */}
      <span className={styles.text}>
        <span className={styles.name}>Szeptucha &amp; Partnerzy</span>
        <span className={styles.region}>PODLASIE · KRAKÓW</span>
      </span>
    </Link>
  );
}
