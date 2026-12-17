import { useRef, useState } from 'react';

import PageHeader from '../../../components/PageHeader.jsx';
import Icon from '../../../components/ui/Icon.jsx';
import SessionCard from './SessionCard.jsx';
import SignupForm from './SignupForm.jsx';

import sessions from '../../../data/schoolSessions.json';
import { GROUP_LIMIT } from '../../../data/schoolForm.js';
import styles from './SchoolSignupPage.module.css';

// SZKOLA SZEPTANIA /szkola: WSTEP → KALENDARZ ZJAZDOW → FORMULARZ
// - ZJAZDY Z schoolSessions.json: KARTY I LISTA W FORMULARZU Z TEJ SAMEJ TABLICY
// - sessionId TRZYMA RODZIC, BO UZYWAJA GO KARTY I FORMULARZ (LIFTING STATE UP)
// - useRef: DOSTEP DO <section> W DOM, ZEBY DO NIEJ PRZEWINAC

// NA START PIERWSZY ZJAZD Z WOLNYMI MIEJSCAMI
const FIRST_AVAILABLE = sessions.find((s) => s.wolneMiejsca > 0) ?? sessions[0];

export default function SchoolSignupPage() {
  const [sessionId, setSessionId] = useState(FIRST_AVAILABLE.id);
  // signupRef.current = <section> z formularzem (po renderze)
  const signupRef = useRef(null);

  function scrollToSignup() {
    signupRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // „Wybierz zjazd”: zapamietaj + przewin
  function handleSelectSession(id) {
    setSessionId(id);
    scrollToSignup();
  }

  return (
    <>
      <PageHeader title="Szkoła Szeptania" divider={false} />

      {/* 1. WSTEP */}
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

          {/* plik z assets/images */}
          <figure className={styles.photo}>
            <img src="/images/hela.png" alt="Babka Hela — mistrzyni szeptania prowadząca zajęcia terenowe" />
          </figure>
        </div>
      </section>

      {/* 2. KALENDARZ */}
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

      {/* 3. FORMULARZ; ref podpina element pod signupRef */}
      <section id="zapisy" ref={signupRef} className={`${styles.section} ${styles.signup}`}>
        <div className={styles.signupInner}>
          <SignupForm sessionId={sessionId} onSessionChange={setSessionId} />
        </div>
      </section>
    </>
  );
}
