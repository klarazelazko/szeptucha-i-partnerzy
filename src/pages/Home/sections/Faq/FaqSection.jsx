import Section from '../../../../components/ui/Section.jsx';
import SectionHeading from '../../../../components/ui/SectionHeading.jsx';
import Accordion from '../../../../components/ui/Accordion.jsx';
import faq from '../../../../data/home/faq.json';
import styles from './FaqSection.module.css';

// Częste pytania: akordeon z faq.json, pierwsze pytanie otwarte
export default function FaqSection() {
  return (
    <Section width="narrow" innerClassName={styles.inner}>
      <SectionHeading
        title="Częste pytania"
        lead="Zanim wezwiesz dyżur terenowy, sprawdź zakres naszych uprawnień i zasady gwarancji."
        size="sm"
        align="center"
      />
      <Accordion items={faq} defaultOpenIndex={0} />
    </Section>
  );
}
