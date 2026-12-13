/**
 * Hero: zdjęcie w tle przyciemnione gradientem, hasło, dwa przyciski i liczniki.
 * Zdjęcie leży w public/images – pliki z public/ są dostępne pod adresem od "/".
 */
import ButtonLink from '../../../../components/ui/ButtonLink.jsx';
import HeroStats from './HeroStats.jsx';
import heroStats from '../../../../data/home/heroStats.json';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  // Gdyby pliku zdjęcia zabrakło, chowamy <img> zamiast pokazywać ikonę „zepsutego” obrazka
  const hideBrokenImage = (event) => {
    event.currentTarget.hidden = true;
  };

  return (
    <section className={styles.hero}>
      {/* alt="" – zdjęcie jest dekoracją, czytnik ekranu je pominie */}
      <img src="/images/hero.png" alt="" className={styles.background} onError={hideBrokenImage} />
      <div className={styles.shade} aria-hidden="true" />

      <div className={`container-wide ${styles.content}`}>
        <div className={`${styles.intro} ${styles.animate}`}>
          <h1 className={styles.title}>Gdzie diabeł nie może, tam szeptuchę pośle</h1>
          <p className={styles.lead}>
            Od pokoleń rozpoznajemy, negocjujemy i przeganiamy to, czego nie powinno być.
            Profesjonalna interwencja terenowa, pisemna gwarancja i pełna dyskrecja.
          </p>
          <div className={styles.actions}>
            <ButtonLink to="/zgloszenie" size="lg" arrow>
              Zgłoś zjawisko
            </ButtonLink>
            <ButtonLink to="/oferta" size="lg" variant="outline">
              Poznaj nasze usługi
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className={styles.statsWrap}>
        <HeroStats stats={heroStats} className={styles.animate} />
      </div>
    </section>
  );
}
