/**
 * Jeden wiersz listy partnerów: imię (mono, mosiądz) + rola po lewej, zakres obowiązków po prawej.
 * Na telefonie obie części układają się jedna pod drugą.
 *
 * @param {string} name   imię, np. „Babka Hela”
 * @param {string} role   stanowisko, np. „Senior Szeptucha”
 * @param {string} scope  czym się zajmuje
 */
import styles from './TeamMemberRow.module.css';

export default function TeamMemberRow({ name, role, scope }) {
  return (
    <li className={styles.row}>
      <div className={styles.who}>
        <span className={styles.name}>{name}</span>
        <span className={styles.role}>{role}</span>
      </div>
      <p className={styles.scope}>{scope}</p>
    </li>
  );
}
