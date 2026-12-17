import styles from './TeamMemberRow.module.css';

// WIERSZ PARTNERA: IMIE I ROLA PO LEWEJ, ZAKRES PO PRAWEJ (NA TELEFONIE JEDNO POD DRUGIM)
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
