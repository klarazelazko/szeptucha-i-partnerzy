import Card from '../../../../components/ui/Card.jsx';
import styles from './MeetingCard.module.css';

// Kafelek zjazdu: okres, data jak kartka z kalendarza, tytuł, opis
export default function MeetingCard({ period, label, day, month, title, text }) {
  return (
    <Card as="article" interactive className={styles.card}>
      <header className={styles.header}>
        <span>{period}</span>
        <span className={styles.label}>{label}</span>
      </header>
      <div className={styles.body}>
        <div className={styles.date}>
          <span className={styles.day}>{day}</span>
          <span className={styles.month}>{month}</span>
        </div>
        <div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.text}>{text}</p>
        </div>
      </div>
    </Card>
  );
}
