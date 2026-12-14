/**
 * Formularz „Zapisz się na wybrany zjazd!”.
 *
 * Jak to działa:
 * 1. Wybrany zjazd NIE jest stanem tego formularza – trzyma go strona-rodzic,
 *    bo zmieniają go też przyciski „Wybierz zjazd” na kartach. Tu dostajemy
 *    go przez propsy: sessionId (wartość) i onSessionChange (zmiana).
 * 2. Pozostałe pola (imię, telefon, e-mail, doświadczenie) trzymamy w jednym
 *    obiekcie stanu `form` – każde pole jest kontrolowane (value + onChange).
 * 3. Walidujemy sami (noValidate wyłącza dymki przeglądarki), błędy pokazujemy pod polami.
 * 4. Po poprawnym wysłaniu pokazujemy ramkę z potwierdzeniem i czyścimy pola.
 */
import { useState } from 'react';

import Field from '../../../components/form/Field.jsx';
import Icon from '../../../components/ui/Icon.jsx';
import sessions from '../../../data/schoolSessions.json';
import { EXPERIENCE_OPTIONS } from '../../../data/schoolForm.js';
import { formatPrice, splitDate } from '../../../utils/format.js';

import controls from '../../../components/form/controls.module.css';
import styles from './SignupForm.module.css';

const EMPTY_FORM = {
  name: '',
  phone: '',
  email: '',
  experience: EXPERIENCE_OPTIONS[0].value,
};

// Prosty wzorzec adresu e-mail: „coś@coś.coś”, bez spacji
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Sprawdza pola. Zwraca obiekt błędów – pusty obiekt oznacza poprawny formularz. */
function validate(form) {
  const errors = {};

  if (!form.name.trim()) errors.name = 'Podaj imię i nazwisko.';
  else if (!form.name.trim().includes(' ')) errors.name = 'Podaj imię i nazwisko (dwa słowa).';

  // Liczymy same cyfry, więc „+48 600 000 000” i „600000000” są poprawne
  const digits = form.phone.replace(/\D/g, '');
  if (!digits) errors.phone = 'Podaj telefon – potwierdzimy nim miejsce.';
  else if (digits.length < 9) errors.phone = 'Numer telefonu jest za krótki (min. 9 cyfr).';

  if (!form.email.trim()) errors.email = 'Podaj adres e-mail – wyślemy na niego szczegóły dojazdu.';
  else if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = 'Adres e-mail wygląda na niepoprawny.';

  return errors;
}

/** Tekst opcji na liście zjazdów, np. „Zjazd I — Szczodre Gody (21 GRU 2026, Supraśl · 420 zł)” */
function sessionLabel(session) {
  const { day, month, year } = splitDate(session.data);
  return `Zjazd ${session.numer} — ${session.nazwa} (${day} ${month} ${year}, ${session.miejsce} · ${formatPrice(session.cena)})`;
}

export default function SignupForm({ sessionId, onSessionChange }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  // null = formularz jeszcze niewysłany; po wysłaniu: { number, session }
  const [confirmation, setConfirmation] = useState(null);

  /** Zmiana jednego pola: nowy obiekt stanu (kopia + jedno pole) i skasowanie błędu tego pola. */
  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault(); // bez tego przeglądarka przeładowałaby stronę

    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // W prawdziwej aplikacji tu byłoby wysłanie danych na serwer (fetch POST).
    // Numer zgłoszenia losujemy sami: SZK-rok/100–999.
    const number = `SZK-${new Date().getFullYear()}/${Math.floor(100 + Math.random() * 900)}`;
    setConfirmation({ number, session: sessions.find((s) => s.id === sessionId) });
    setForm(EMPTY_FORM); // czyścimy pola – można zapisać kolejną osobę
  }

  /** Wspólne atrybuty pól tekstowych (wartość, zmiana, wygląd, informacja o błędzie). */
  function textFieldProps(name) {
    return {
      id: `szkola-${name}`,
      value: form[name],
      onChange: (e) => updateField(name, e.target.value),
      className: controls.input,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `szkola-${name}-error` : undefined,
    };
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h2 className={styles.title}>Zapisz się na wybrany zjazd!</h2>

      <div className={styles.grid}>
        {/* Lista zjazdów – wartość przychodzi od rodzica, więc karta i lista są zawsze zgodne */}
        <div className={styles.wide}>
          <Field id="szkola-zjazd" label="Wybrany zjazd">
            <div className={controls.selectWrapper}>
              <select
                id="szkola-zjazd"
                className={controls.select}
                value={sessionId}
                onChange={(e) => onSessionChange(e.target.value)}
              >
                {sessions.map((session) => (
                  <option key={session.id} value={session.id} disabled={session.wolneMiejsca === 0}>
                    {sessionLabel(session)}
                  </option>
                ))}
              </select>
              <Icon name="expandMore" className={controls.selectArrow} />
            </div>
          </Field>
        </div>

        <Field id="szkola-name" label="Imię i nazwisko" error={errors.name}>
          <input type="text" placeholder="np. Marta Zielińska" autoComplete="name" {...textFieldProps('name')} />
        </Field>

        <Field id="szkola-phone" label="Telefon kontaktowy" error={errors.phone}>
          <input type="tel" placeholder="+48 600 000 000" autoComplete="tel" {...textFieldProps('phone')} />
        </Field>

        <Field id="szkola-email" label="Adres e-mail" error={errors.email}>
          <input type="email" placeholder="marta@przyklad.pl" autoComplete="email" {...textFieldProps('email')} />
        </Field>

        <Field id="szkola-experience" label="Doświadczenie">
          <div className={controls.selectWrapper}>
            <select
              id="szkola-experience"
              className={controls.select}
              value={form.experience}
              onChange={(e) => updateField('experience', e.target.value)}
            >
              {EXPERIENCE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <Icon name="expandMore" className={controls.selectArrow} />
          </div>
        </Field>
      </div>

      <div className={styles.footer}>
        <button type="submit" className={styles.submit}>
          <span>Wyślij zgłoszenie na zjazd</span>
          <Icon name="arrowForward" className={styles.submitArrow} />
        </button>
        <p className={styles.note}>W cenie zjazdu: materiały zielarskie, skrypt i ciepły posiłek.</p>
      </div>

      {/* Renderowanie warunkowe: ramka pojawia się dopiero po udanym wysłaniu.
          role="status" – czytnik ekranu odczyta komunikat, gdy się pojawi. */}
      {confirmation && (
        <div className={styles.confirmation} role="status">
          <Icon name="verified" className={styles.confirmationIcon} />
          <div className={styles.confirmationText}>
            <span className={styles.confirmationLabel}>
              Zgłoszenie na warsztaty przyjęte · Sygn. {confirmation.number}
            </span>
            <p className={styles.confirmationMessage}>
              Dziękujemy. Wpisaliśmy Cię na listę uczestników zjazdu „{confirmation.session.nazwa}” — szczegóły dojazdu
              ({confirmation.session.miejsce}) wyślemy najpóźniej 7 dni przed zjazdem.
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
