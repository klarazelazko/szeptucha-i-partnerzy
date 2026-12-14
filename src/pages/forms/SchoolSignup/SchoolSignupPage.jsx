/**
 * Formularz 5: SZKOŁA SZEPTANIA (/szkola)
 *
 * Strona ma trzy części: wstęp ze zdjęciem Babki Heli → kalendarz zjazdów → formularz zapisu.
 *
 * Jak to działa:
 * 1. Zjazdy są w pliku danych schoolSessions.json – karty i lista w formularzu
 *    powstają z tej samej tablicy (.map), więc zmiana daty czy ceny to zmiana w jednym miejscu.
 * 2. Wybrany zjazd (sessionId) trzymamy TUTAJ, w rodzicu, a nie w formularzu.
 *    Potrzebują go dwa komponenty: karty (który przycisk jest czerwony) i formularz
 *    (co pokazuje lista). To tzw. „podniesienie stanu” (lifting state up).
 * 3. „Wybierz zjazd” ustawia zjazd i przewija stronę do formularza.
 *    Do przewinięcia potrzebujemy samego elementu DOM sekcji – dostajemy go przez useRef.
 */
import { useRef, useState } from 'react';

import PageHeader from '../../../components/PageHeader.jsx';
import Icon from '../../../components/ui/Icon.jsx';
import SessionCard from './SessionCard.jsx';
import SignupForm from './SignupForm.jsx';

import sessions from '../../../data/schoolSessions.json';
import { GROUP_LIMIT } from '../../../data/schoolForm.js';
import styles from './SchoolSignupPage.module.css';

// Domyślnie wybrany pierwszy zjazd, na który są jeszcze miejsca
const FIRST_AVAILABLE = sessions.find((s) => s.wolneMiejsca > 0) ?? sessions[0];

export default function SchoolSignupPage() {
  const [sessionId, setSessionId] = useState(FIRST_AVAILABLE.id);
  // signupRef.current to element <section> z formularzem (React wpisze go po renderze)
  const signupRef = useRef(null);

  function scrollToSignup() {
    signupRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Kliknięcie „Wybierz zjazd” na karcie: zapamiętaj zjazd i przewiń do formularza
  function handleSelectSession(id) {
    setSessionId(id);
    scrollToSignup();
  }

  return (
    <>
      <PageHeader title="Szkoła Szeptania" divider={false} />

      {/* ---------- 1. Wstęp: opis po lewej, zdjęcie prowadzącej po prawej ---------- */}
      <section className={`${styles.section} ${styles.introSection}`}>
        <div className={`container-wide ${styles.intro}`}>
          <div className={styles.introText}>
            <h2 className={styles.introTitle}>Praktyczne rzemiosło ochrony domu, zielarstwa i mediacji z bytami</h2>
            <p className={styles.introLead}>
              Cztery kameralne zjazdy terenowe w roku, zsynchronizowane z najważniejszymi świętami cyklu słowiańskiego.
              Uczymy wyłącznie sprawdzonych procedur z archiwum kancelarii — od rozpoznania śladów na miejscu po
              bezpieczne zawieranie ugód.
            </p>
            <div className={styles.introActions}>
              <button type="button" className={styles.cta} onClick={scrollToSignup}>
                <span>Przejdź do zapisów</span>
                <Icon name="arrowDownward" className={styles.ctaIcon} />
              </button>
              <span className={styles.groupLimit}>MAKS. {GROUP_LIMIT} OSÓB W GRUPIE</span>
            </div>
          </div>

          {/* Plik leży w public/images – Vite serwuje folder public pod adresem „/” */}
          <figure className={styles.photo}>
            <img src="/images/szkola.jpg" alt="Babka Hela — mistrzyni szeptania prowadząca zajęcia terenowe" />
          </figure>
        </div>
      </section>

      {/* ---------- 2. Kalendarz zjazdów (karty z pliku JSON) ---------- */}
      <section className={styles.section} aria-labelledby="kalendarz-tytul">
        <div className={`container-wide ${styles.calendar}`}>
          <div className={styles.calendarHeader}>
            <h2 id="kalendarz-tytul" className={styles.sectionTitle}>
              Kalendarz spotkań
            </h2>
            <span className={styles.calendarKicker}>HARMONOGRAM 2026 / 2027</span>
          </div>

          <div className={styles.sessions}>
            {sessions.map((session) => (
              <SessionCard
                key={session.id}
                session={session}
                selected={session.id === sessionId}
                onSelect={handleSelectSession}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 3. Formularz zapisu ---------- */}
      <section id="zapisy" ref={signupRef} className={`${styles.section} ${styles.signup}`}>
        <div className={styles.signupInner}>
          <SignupForm sessionId={sessionId} onSessionChange={setSessionId} />
        </div>
      </section>
    </>
  );
}
