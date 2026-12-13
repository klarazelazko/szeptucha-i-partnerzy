/** Szkoła Szeptania: opis z przyciskiem zapisu i kalendarz zjazdów (kafelki z JSON). */
import Section from '../../../../components/ui/Section.jsx';
import SectionHeading from '../../../../components/ui/SectionHeading.jsx';
import ButtonLink from '../../../../components/ui/ButtonLink.jsx';
import MeetingCard from './MeetingCard.jsx';
import meetings from '../../../../data/home/schoolMeetings.json';
import styles from './SchoolSection.module.css';

export default function SchoolSection() {
  return (
    <Section innerClassName={styles.grid}>
      <div className={styles.about}>
        <SectionHeading
          title="Dołącz do naszej Szkoły Szeptania"
          lead="Praktyczne warsztaty rozpoznawania bytów, warzenia ziół i zabezpieczania domostw prowadzone przez Babkę Helę przed najważniejszymi świętami w roku."
        />
        <div className={styles.signup}>
          <ButtonLink to="/szkola/zapis" size="md" arrow>
            Zapisz się do Szkoły Szeptania
          </ButtonLink>
          <span className={styles.note}>NABÓR ZIMOWY OTWARTY!</span>
        </div>
      </div>

      <div className={styles.calendar}>
        <span className={styles.calendarLabel}>KALENDARZ ŚWIĄT I ZJAZDÓW</span>
        <div className={styles.meetings}>
          {meetings.map((meeting) => (
            <MeetingCard key={meeting.title} {...meeting} />
          ))}
        </div>
      </div>
    </Section>
  );
}
