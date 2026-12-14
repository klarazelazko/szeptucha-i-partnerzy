/**
 * Nagłówek widoku w ciemnym motywie (Oferta, Bestiariusz):
 * duży szeryfowy tytuł, opcjonalny podpis (mono, mosiądz), opis i ozdobna kreska z rombem.
 *
 * @param {string} title    tytuł strony – jedyny <h1> na stronie
 * @param {string} kicker   krótki podpis pod tytułem, np. „Baza wiedzy”
 * @param children          opis pod tytułem (zwykły tekst)
 */
import styles from './PageHeader.module.css';

export default function PageHeader({ title, kicker, children }) {
  return (
    <header className={styles.header}>
      <div className={`container-wide ${styles.inner}`}>
        <h1 className={styles.title}>{title}</h1>
        {kicker && <p className={styles.kicker}>{kicker}</p>}
        {children && <p className={styles.lead}>{children}</p>}

        {/* Separator: linia – romb – linia. Czysta dekoracja, więc aria-hidden */}
        <div className={styles.divider} aria-hidden="true">
          <span className={styles.line} />
          <span className={styles.diamond} />
          <span className={styles.line} />
        </div>
      </div>
    </header>
  );
}
