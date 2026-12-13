/** „Jak działamy?” – nagłówek z przyciskiem i cztery karty kroków (lista numerowana). */
import Section from '../../../../components/ui/Section.jsx';
import SectionHeading from '../../../../components/ui/SectionHeading.jsx';
import ButtonLink from '../../../../components/ui/ButtonLink.jsx';
import StepCard from './StepCard.jsx';
import steps from '../../../../data/home/steps.json';
import styles from './StepsSection.module.css';

export default function StepsSection() {
  return (
    <Section tone="dark" spacing="md" innerClassName={styles.inner}>
      <div className={styles.head}>
        <SectionHeading title="Jak działamy?" size="lg" />
        <ButtonLink to="/zgloszenie" arrow className={styles.cta}>
          Rozpocznij zgłoszenie
        </ButtonLink>
      </div>

      <ol className={styles.grid}>
        {steps.map((step, index) => (
          <StepCard
            key={step.title}
            number={index + 1}
            title={step.title}
            text={step.text}
            isLast={index === steps.length - 1}
          />
        ))}
      </ol>
    </Section>
  );
}
