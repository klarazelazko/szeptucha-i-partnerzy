/**
 * Plakietka z charakterem istoty (wroga / neutralna / przyjazna).
 * Kolor zależy od pola `charakter`, a tekst pochodzi z pola `opisCharakteru`,
 * więc może zawierać niuanse, np. „przyjazna, jeśli nakarmiony”.
 * Opis zaczynający się od „bardzo” (np. strzyga) dostaje mocniejszy, czerwony wariant.
 */
import { cx } from '../../utils/classNames.js';
import styles from './CharacterBadge.module.css';

export default function CharacterBadge({ creature }) {
  const isExtreme = creature.opisCharakteru.startsWith('bardzo');

  return (
    <span className={cx(styles.badge, styles[creature.charakter], isExtreme && styles.extreme)}>
      {creature.opisCharakteru}
    </span>
  );
}
