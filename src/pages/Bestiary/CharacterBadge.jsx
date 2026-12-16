import { cx } from '../../utils/classNames.js';
import styles from './CharacterBadge.module.css';

// PLAKIETKA CHARAKTERU: KOLOR Z `charakter`, TEKST Z `opisCharakteru`
// OPIS OD „BARDZO” (NP. STRZYGA) → MOCNIEJSZY CZERWONY
export default function CharacterBadge({ creature }) {
  const isExtreme = creature.opisCharakteru.startsWith('bardzo');

  return (
    <span className={cx(styles.badge, styles[creature.charakter], isExtreme && styles.extreme)}>
      {creature.opisCharakteru}
    </span>
  );
}
