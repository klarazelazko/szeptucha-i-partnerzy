/** Nagłówek widoku: mały nadtytuł, tytuł, opis i ornament. */
import Ornament from './Ornament.jsx';
import styles from './PageHeader.module.css';

export default function PageHeader({ kicker, title, children }) {
  return (
    <header className={styles.header}>
      {kicker && <p className={styles.kicker}>{kicker}</p>}
      <h1>{title}</h1>
      {children && <p className={styles.lead}>{children}</p>}
      <Ornament />
    </header>
  );
}
