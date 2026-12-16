/**
 * Widok „Zespół” (/zespol), ciemny motyw.
 * Trzy części: nagłówek strony → zdjęcie + opis + lista partnerów → dwa oddziały i przycisk do Szkoły.
 * Wszystkie treści (zdjęcie, osoby, oddziały) są w src/data/team.json,
 * więc zmiana tekstu nie wymaga grzebania w JSX.
 */
import PageHeader from '../../components/PageHeader.jsx';
import Section from '../../components/ui/Section.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import ButtonLink from '../../components/ui/ButtonLink.jsx';
import TeamMemberRow from './TeamMemberRow.jsx';
import OfficeCard from './OfficeCard.jsx';
import team from '../../data/team.json';
import styles from './TeamPage.module.css';

export default function TeamPage() {
  // Destrukturyzacja: wyciągamy trzy części pliku JSON do osobnych stałych
  const { zdjecie, czlonkowie, oddzialy } = team;

  return (
    <>
      <PageHeader title="Zespół kancelarii" align="left" divider={false} className={styles.pageHeader}>
        Łączymy podlaską tradycję zielarsko-obrzędową z krakowską dyscypliną dokumentacji. Każdą
        sprawę prowadzi wyznaczony partner odpowiedzialny za protokół i gwarancję.
      </PageHeader>

      {/* 1. Zdjęcie po lewej, opis i partnerzy po prawej */}
      <Section spacing="md" innerClassName={styles.intro} aria-label="O zespole">
        {/* Zdjęcie w ramce bez podpisu – kto jest na zdjęciu, mówi tekst alternatywny (alt) */}
        <div className={styles.photoFrame}>
          <img className={styles.photo} src={zdjecie.src} alt={zdjecie.alt} />
        </div>

        <div className={styles.content}>
          <SectionHeading
            title="Kancelaria rodzinna od trzech pokoleń"
            size="sm"
            lead="Od 1974 roku prowadzimy wspólną praktykę, w której podlaskie zielarstwo i obrzędowość spotykają się z krakowskim rygorem dokumentacji. Każdą interwencję prowadzimy pod imienną odpowiedzialnością jednego z partnerów."
            className={styles.heading}
          />

          {/* map() zamienia każdą osobę z JSON-a na jeden wiersz listy */}
          <ul className={styles.members}>
            {czlonkowie.map((osoba) => (
              <TeamMemberRow key={osoba.slug} name={osoba.imie} role={osoba.rola} scope={osoba.zakres} />
            ))}
          </ul>
        </div>
      </Section>

      {/* 2. Oddziały na jaśniejszym panelu */}
      <Section tone="panel" spacing="md" innerClassName={styles.offices} aria-label="Oddziały">
        <SectionHeading title="Dwa oddziały operacyjne" align="center" />

        <div className={styles.officeGrid}>
          {oddzialy.map((oddzial) => (
            <OfficeCard key={oddzial.slug} city={oddzial.miasto}>
              {oddzial.opis}
            </OfficeCard>
          ))}
        </div>

        {/* <Link> (w ButtonLink) – przejście do /szkola bez przeładowania strony */}
        <div className={styles.actions}>
          <ButtonLink to="/szkola" size="md" arrow>
            Zobacz zjazdy Szkoły Szeptania
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
