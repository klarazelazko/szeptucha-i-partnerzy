/**
 * Karuzela opinii klientów – po 3 opinie na stronę.
 * Logika (która strona, autoodtwarzanie, pauza) siedzi w hooku useCarousel,
 * a ten komponent odpowiada tylko za wygląd.
 *
 * Wszystkie strony leżą obok siebie w jednym „torze” (flex);
 * pokazujemy wybraną, przesuwając tor o index × 100% w lewo.
 */
import Section from '../../../../components/ui/Section.jsx';
import SectionHeading from '../../../../components/ui/SectionHeading.jsx';
import IconButton from '../../../../components/ui/IconButton.jsx';
import TestimonialCard from './TestimonialCard.jsx';
import { useCarousel } from '../../../../hooks/useCarousel.js';
import { chunk } from '../../../../utils/chunk.js';
import testimonials from '../../../../data/home/testimonials.json';
import styles from './TestimonialsSection.module.css';

const PER_PAGE = 3;
const AUTOPLAY_MS = 6500;
const PAGES = chunk(testimonials, PER_PAGE);

const pad = (n) => String(n).padStart(2, '0'); // 1 → "01"

export default function TestimonialsSection() {
  const { index, next, prev, pause, resume } = useCarousel(PAGES.length, { interval: AUTOPLAY_MS });

  return (
    <Section tone="panel" spacing="md" aria-label="Opinie klientów" innerClassName={styles.inner}>
      <div className={styles.head}>
        <SectionHeading title="Opinie klientów" size="sm" align="center" className={styles.title} />
        <div className={styles.controls}>
          {/* aria-live: czytnik ekranu ogłosi zmianę strony */}
          <span className={styles.counter} aria-live="polite">
            {pad(index + 1)} / {pad(PAGES.length)}
          </span>
          <IconButton icon="chevronLeft" label="Poprzednie opinie" onClick={prev} />
          <IconButton icon="chevronRight" label="Następne opinie" onClick={next} />
        </div>
      </div>

      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{ transform: `translateX(-${index * 100}%)` }}
          onMouseEnter={pause}
          onMouseLeave={resume}
        >
          {PAGES.map((page, pageIndex) => (
            // inert: ukryte strony nie łapią fokusu klawiatury (Tab)
            <div key={pageIndex} className={styles.page} inert={pageIndex !== index}>
              {page.map((testimonial) => (
                <TestimonialCard key={testimonial.signature} {...testimonial} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
