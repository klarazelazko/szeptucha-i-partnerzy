/**
 * Karta istoty w bestiariuszu.
 * Cała karta prowadzi do szczegółów, a przycisk „To chyba u mnie”
 * otwiera formularz zgłoszenia z już wybraną istotą (?istota=slug).
 */
import { Link } from 'react-router-dom';
import Icon from '../../components/ui/Icon.jsx';
import LevelMeter from '../../components/LevelMeter.jsx';
import CharacterBadge from './CharacterBadge.jsx';
import { CREATURE_TYPES } from '../../data/dictionaries.js';
import styles from './CreatureCard.module.css';

// Ile objawów pokazać na karcie (reszta w szczegółach)
const SYMPTOMS_ON_CARD = 3;

/**
 * @param {object}  creature  istota z creatures.json
 * @param {boolean} showType  czy pokazać typ (np. „NOCNA”) nad nazwą.
 *   W katalogu go nie ma (wzór), a na stronie szczegółów, w sekcji
 *   z istotami z różnych typów, pomaga je odróżnić.
 */
export default function CreatureCard({ creature, showType = false }) {
  return (
    <article className={styles.card}>
      <div className={styles.body}>
        {/* Plakietka charakteru; z typem: typ po lewej, plakietka po prawej */}
        <div className={styles.top}>
          {showType && <span className={styles.type}>{CREATURE_TYPES[creature.typ]}</span>}
          <CharacterBadge creature={creature} />
        </div>

        <div>
          <h3 className={styles.name}>
            <Link to={`/bestiariusz/${creature.slug}`} className={styles.link}>
              {creature.nazwa}
            </Link>
          </h3>
          <p className={styles.danger}>
            Zagrożenie <LevelMeter value={creature.poziomZagrozenia} label="Poziom zagrożenia" />
          </p>
        </div>

        <div className={styles.symptoms}>
          <p className={styles.symptomsLabel}>Objawy:</p>
          <ul className={styles.symptomsList}>
            {creature.objawy.slice(0, SYMPTOMS_ON_CARD).map((symptom) => (
              <li key={symptom}>{symptom}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.footer}>
        <span className={styles.time}>
          <Icon name="schedule" className={styles.timeIcon} />
          {creature.poraAktywnosci}
        </span>
        <Link to={`/zgloszenie?istota=${creature.slug}`} className={styles.report}>
          To chyba u mnie
        </Link>
      </div>
    </article>
  );
}
