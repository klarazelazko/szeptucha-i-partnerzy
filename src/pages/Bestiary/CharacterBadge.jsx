/**
 * Plakietka z charakterem istoty (wroga / neutralna / przyjazna).
 * Kolor zależy od charakteru, a tekst pochodzi z pola opisCharakteru,
 * więc może zawierać niuanse, np. „przyjazna, jeśli nakarmiony”.
 */
import styles from './CharacterBadge.module.css';

export default function CharacterBadge({ creature }) {
  return (
    <span className={`${styles.badge} ${styles[creature.charakter]}`}>
      {creature.opisCharakteru}
    </span>
  );
}
