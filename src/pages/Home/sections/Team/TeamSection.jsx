/** „Kto odbiera zgłoszenia” – zdjęcie zespołu z podpisem i lista osób. */
import Section from '../../../../components/ui/Section.jsx';
import SectionHeading from '../../../../components/ui/SectionHeading.jsx';
import Card from '../../../../components/ui/Card.jsx';
import TeamMemberItem from './TeamMemberItem.jsx';
import teamMembers from '../../../../data/home/teamMembers.json';
import styles from './TeamSection.module.css';

export default function TeamSection() {
  return (
    <Section innerClassName={styles.grid}>
      <Card as="figure" className={styles.figure}>
        <div className={styles.photo}>
          <img src="/images/zespol.jpg" alt="Mikołaj, Babka Hela i Zosia w krakowskim biurze Szeptucha & Partnerzy" />
        </div>
        <figcaption className={styles.caption}>
          <span>OD LEWEJ: MIKOŁAJ · BABKA HELA · ZOSIA</span>
          <span>KRAKÓW · UL. KANONICZA 14</span>
        </figcaption>
      </Card>

      <div className={styles.content}>
        <SectionHeading
          title="Kto odbiera zgłoszenia"
          lead="Trzypokoleniowa firma rodzinna z Podlasia i Krakowa. Od 1974 roku łączymy dawne rytuały z nowoczesną obsługą."
          size="lg"
        />
        <ul className={styles.list}>
          {teamMembers.map((member) => (
            // {...member} przekazuje wszystkie pola obiektu jako propsy
            <TeamMemberItem key={member.name} {...member} />
          ))}
        </ul>
      </div>
    </Section>
  );
}
