/**
 * Czerwony pasek nad nagłówkiem: status dyżuru i numer linii pilnej.
 * Pulsująca kropka to czysty CSS (animacje @keyframes w module CSS).
 */
import { CONTACT } from '../config/navigation.js';
import styles from './DispatchBar.module.css';

export default function DispatchBar() {
  return (
    <div className={styles.bar}>
      <div className={`container-wide ${styles.inner}`}>
        <span className={styles.status}>
          {/* dwie warstwy: rozchodzący się „ping” i migająca kropka */}
          <span className={styles.pulse} aria-hidden="true">
            <span className={styles.ping} />
            <span className={styles.dot} />
          </span>
          <span>DYSPOZYTORNIA 24/7: DYŻUR NOCNY AKTYWNY · KRAKÓW / PODLASIE</span>
        </span>
        {/* tel: – na telefonie kliknięcie od razu wybiera numer */}
        <a className={styles.phone} href={CONTACT.hotlineHref}>
          LINIA PILNA: {CONTACT.hotline}
        </a>
      </div>
    </div>
  );
}
