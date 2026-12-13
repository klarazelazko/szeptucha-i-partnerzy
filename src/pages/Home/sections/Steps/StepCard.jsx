/**
 * Karta jednego kroku procedury: numer, linia ze strzałką, tytuł i opis.
 * Ostatni krok (isLast) zamiast strzałki ma kwadracik – „koniec procedury”.
 */
import Card from '../../../../components/ui/Card.jsx';
import Icon from '../../../../components/ui/Icon.jsx';
import styles from './StepCard.module.css';

export default function StepCard({ number, title, text, isLast = false }) {
  return (
    <Card as="li" interactive lift className={styles.card}>
      <div className={styles.marker}>
        {/* padStart: 1 → "01" */}
        <span className={styles.number}>{String(number).padStart(2, '0')}</span>
        <span className={styles.line} aria-hidden="true" />
        {isLast ? <span className={styles.end} aria-hidden="true" /> : <Icon name="arrowForward" className={styles.arrow} />}
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.text}>{text}</p>
    </Card>
  );
}
