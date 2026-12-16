import { cx } from '../../utils/classNames.js';
import styles from './CharacterBadge.module.css';

// Plakietka charakteru: kolor z `charakter`, tekst z `opisCharakteru`
// opis od „bardzo” (np. strzyga) → mocniejszy czerwony
export default function CharacterBadge({ creature }) {
  const isExtreme = creature.opisCharakteru.startsWith('bardzo');

  return (
    <span className={cx(styles.badge, styles[creature.charakter], isExtreme && styles.extreme)}>
      {creature.opisCharakteru}
    </span>
  );
}
