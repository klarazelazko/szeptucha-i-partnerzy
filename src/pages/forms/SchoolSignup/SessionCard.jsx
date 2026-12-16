import { cx } from '../../../utils/classNames.js';
import { formatPrice, formatSeats, splitDate } from '../../../utils/format.js';
import styles from './SessionCard.module.css';

// KARTA ZJAZDU; BEZ STANU – `selected` DAJE RODZIC, onSelect(id) GO INFORMUJE
export default function SessionCard({ session, selected, onSelect }) {
  const { day, month } = splitDate(session.data);
  const isFull = session.wolneMiejsca === 0;

  return (
    <article className={styles.card}>
      <div className={styles.label}>
        ZJAZD {session.numer}: {session.miejsce.toUpperCase()}
      </div>

      <div className={styles.body}>
        {/* dateTime: data dla maszyn, w srodku skrot dla ludzi */}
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
          aria-pressed={selected} // czytnik powie „wcisniety”
        >
          {selected ? 'Wybrany zjazd' : 'Wybierz zjazd'}
        </button>
      </div>
    </article>
  );
}
