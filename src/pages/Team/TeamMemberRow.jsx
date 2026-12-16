import styles from './TeamMemberRow.module.css';

// Wiersz partnera: imię i rola po lewej, zakres po prawej (na telefonie jedno pod drugim)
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
