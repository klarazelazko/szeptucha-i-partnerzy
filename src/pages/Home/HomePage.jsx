import HeroSection from './sections/Hero/HeroSection.jsx';
import StepsSection from './sections/Steps/StepsSection.jsx';
import TeamSection from './sections/Team/TeamSection.jsx';
import TestimonialsSection from './sections/Testimonials/TestimonialsSection.jsx';
import SchoolSection from './sections/School/SchoolSection.jsx';
import FaqSection from './sections/Faq/FaqSection.jsx';

// STRONA GLOWNA: TYLKO UKLADA SEKCJE (KAZDA W sections/, TRESCI W data/home/*.json)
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
