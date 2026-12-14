/**
 * Karta jednego zjazdu w „Kalendarzu spotkań”.
 * Sama nic nie zapamiętuje – o tym, który zjazd jest wybrany, decyduje strona-rodzic
 * (prop `selected`), a kliknięcie „Wybierz zjazd” tylko ją o tym informuje (onSelect).
 *
 * @param {object}   session   zjazd z schoolSessions.json
 * @param {boolean}  selected  czy to zjazd wybrany w formularzu (czerwony przycisk)
 * @param {function} onSelect  wywoływana z id zjazdu po kliknięciu przycisku
 */
import { cx } from '../../../utils/classNames.js';
import { formatPrice, formatSeats, splitDate } from '../../../utils/format.js';
import styles from './SessionCard.module.css';

export default function SessionCard({ session, selected, onSelect }) {
  const { day, month } = splitDate(session.data);
  const isFull = session.wolneMiejsca === 0;

  return (
    <article className={styles.card}>
      <div className={styles.label}>
        ZJAZD {session.numer}: {session.miejsce.toUpperCase()}
      </div>

      <div className={styles.body}>
        {/* <time dateTime> – data czytelna dla maszyn (np. wyszukiwarki), obok skrót dla ludzi */}
        <time className={styles.date} dateTime={session.data}>
          <span className={styles.day}>{day}</span>
          <span className={styles.month}>{month}</span>
        </time>
        <div className={styles.text}>
          <h3 className={styles.title}>{session.nazwa}</h3>
          <p className={styles.description}>{session.opis}</p>
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.meta}>
          <span className={styles.price}>{formatPrice(session.cena)}</span>
          <span className={styles.seats}>{isFull ? 'brak miejsc' : formatSeats(session.wolneMiejsca)}</span>
        </div>
        <button
          type="button"
          className={cx(styles.pick, selected && styles.pickSelected)}
          onClick={() => onSelect(session.id)}
          disabled={isFull}
          aria-pressed={selected} // czytnik ekranu powie „wciśnięty” przy wybranym zjeździe
        >
          {selected ? 'Wybrany zjazd' : 'Wybierz zjazd'}
        </button>
      </div>
    </article>
  );
}
