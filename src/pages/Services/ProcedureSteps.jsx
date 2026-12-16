/**
 * Przebieg usługi: ponumerowane kroki (01, 02, 03) w trzech kolumnach.
 * Między krokami strzałka „dalej”, przy ostatnim mały mosiężny kwadrat – koniec procedury.
 *
 * @param {{ tytul: string, opis?: string }[]} steps
 */
import Icon from '../../components/ui/Icon.jsx';
import styles from './ProcedureSteps.module.css';

export default function ProcedureSteps({ steps }) {
  return (
    // <ol> – lista uporządkowana, kolejność kroków ma znaczenie
    <ol className={styles.steps}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.tytul} className={styles.step}>
            <div className={styles.marker} aria-hidden="true">
              {/* padStart: 1 → "01" */}
              <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.line} />
              {isLast ? (
                <span className={styles.end} />
              ) : (
                <Icon name="arrowForward" className={styles.arrow} />
              )}
            </div>
            <h3 className={styles.title}>{step.tytul}</h3>
            {step.opis && <p className={styles.text}>{step.opis}</p>}
          </li>
        );
      })}
    </ol>
  );
}
