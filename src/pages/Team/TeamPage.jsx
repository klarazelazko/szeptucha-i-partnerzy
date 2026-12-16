import PageHeader from '../../components/PageHeader.jsx';
import Section from '../../components/ui/Section.jsx';
import SectionHeading from '../../components/ui/SectionHeading.jsx';
import ButtonLink from '../../components/ui/ButtonLink.jsx';
import TeamMemberRow from './TeamMemberRow.jsx';
import OfficeCard from './OfficeCard.jsx';
import team from '../../data/team.json';
import styles from './TeamPage.module.css';

// WIDOK /zespol: NAGLOWEK, ZDJECIE + PARTNERZY, ODDZIALY; TRESCI W data/team.json
export default function TeamPage() {
  // destrukturyzacja: trzy czesci JSON-a do osobnych stalych
  const { zdjecie, czlonkowie, oddzialy } = team;

  return (
    <>
      <PageHeader title="Zespół kancelarii" align="left" divider={false} className={styles.pageHeader}>
        Łączymy podlaską tradycję zielarsko-obrzędową z krakowską dyscypliną dokumentacji. Każdą
        sprawę prowadzi wyznaczony partner odpowiedzialny za protokół i gwarancję.
      </PageHeader>

      {/* ZDJECIE | OPIS I PARTNERZY */}
      <Section spacing="md" innerClassName={styles.intro} aria-label="O zespole">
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

          {/* map(): kazda osoba → wiersz; key musi byc unikalny */}
          <ul className={styles.members}>
            {czlonkowie.map((osoba) => (
              <TeamMemberRow key={osoba.slug} name={osoba.imie} role={osoba.rola} scope={osoba.zakres} />
            ))}
          </ul>
        </div>
      </Section>

      {/* ODDZIALY */}
      <Section tone="panel" spacing="md" innerClassName={styles.offices} aria-label="Oddziały">
        <SectionHeading title="Dwa oddziały operacyjne" align="center" />

        <div className={styles.officeGrid}>
          {oddzialy.map((oddzial) => (
            <OfficeCard key={oddzial.slug} city={oddzial.miasto}>
              {oddzial.opis}
            </OfficeCard>
          ))}
        </div>

        <div className={styles.actions}>
          <ButtonLink to="/szkola" size="md" arrow>
            Zobacz zjazdy Szkoły Szeptania
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
