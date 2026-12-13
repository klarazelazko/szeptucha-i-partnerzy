/**
 * Strona główna. HomePage tylko układa sekcje w kolejności –
 * każda sekcja ma własny folder w sections/, a treści leżą w src/data/home/*.json.
 */
import HeroSection from './sections/Hero/HeroSection.jsx';
import StepsSection from './sections/Steps/StepsSection.jsx';
import TeamSection from './sections/Team/TeamSection.jsx';
import TestimonialsSection from './sections/Testimonials/TestimonialsSection.jsx';
import SchoolSection from './sections/School/SchoolSection.jsx';
import FaqSection from './sections/Faq/FaqSection.jsx';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StepsSection />
      <TeamSection />
      <TestimonialsSection />
      <SchoolSection />
      <FaqSection />
    </>
  );
}
