import { CONTACT } from '../config/navigation.js';
import styles from './DispatchBar.module.css';

// Czerwony pasek dyżuru z numerem linii pilnej (tylko strona główna)
export default function DispatchBar() {
  return (
    <div className={styles.bar}>
      <div className={`container-wide ${styles.inner}`}>
        <span className={styles.status}>
          {/* pulsująca kropka: animacja @keyframes w CSS */}
          <span className={styles.pulse} aria-hidden="true">
            <span className={styles.ping} />
            <span className={styles.dot} />
          </span>
          <span>DYSPOZYTORNIA 24/7: DYŻUR NOCNY AKTYWNY · KRAKÓW / PODLASIE</span>
        </span>
        {/* tel: na telefonie od razu dzwoni */}
        <a className={styles.phone} href={CONTACT.hotlineHref}>
          LINIA PILNA: {CONTACT.hotline}
        </a>
      </div>
    </div>
  );
}
