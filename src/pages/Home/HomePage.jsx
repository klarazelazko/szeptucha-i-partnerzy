import HeroSection from './sections/Hero/HeroSection.jsx';
import StepsSection from './sections/Steps/StepsSection.jsx';
import TeamSection from './sections/Team/TeamSection.jsx';
import TestimonialsSection from './sections/Testimonials/TestimonialsSection.jsx';
import SchoolSection from './sections/School/SchoolSection.jsx';
import FaqSection from './sections/Faq/FaqSection.jsx';

// Strona główna: tylko układa sekcje (każda w sections/, treści w data/home/*.json)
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
