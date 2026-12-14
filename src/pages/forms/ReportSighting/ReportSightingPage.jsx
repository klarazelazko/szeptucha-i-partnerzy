/**
 * Formularz 1: ZGŁOŚ ZJAWISKO (/zgloszenie)
 *
 * Po lewej formularz w trzech częściach (usługa → objawy → wyjazd i kontakt),
 * po prawej „Wstępny kosztorys”, który przelicza się na żywo, i numer linii pilnej.
 *
 * Jak to działa:
 * 1. Wszystkie odpowiedzi trzymamy w JEDNYM obiekcie stanu `form` (useState).
 *    Każde pole jest „kontrolowane”: pokazuje wartość ze stanu, a onChange ją zmienia.
 * 2. Kosztorys NIE jest osobnym stanem – liczymy go z `form` przy każdym renderze.
 *    Zmiana usługi → nowy stan → React renderuje stronę → kosztorys ma nowe kwoty.
 * 3. Parametr ?istota=slug (z przycisku „To chyba u mnie” w bestiariuszu)
 *    wypełnia na starcie pole „Podejrzewany byt” i zaznacza pasującą usługę.
 */
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import PageHeader from '../../../components/PageHeader.jsx';
import Icon from '../../../components/ui/Icon.jsx';
import FormSection from '../../../components/form/FormSection.jsx';
import Field from '../../../components/form/Field.jsx';
import ChoiceCard from '../../../components/form/ChoiceCard.jsx';
import CheckboxTile from '../../../components/form/CheckboxTile.jsx';
import EstimateCard from './EstimateCard.jsx';

import creatures from '../../../data/creatures.json';
import services from '../../../data/services.json';
import {
  SERVICE_OPTIONS,
  SYMPTOM_OPTIONS,
  URGENCY_OPTIONS,
  REGION_OPTIONS,
  findOption,
} from '../../../data/reportForm.js';
import { formatPrice } from '../../../utils/format.js';

import controls from '../../../components/form/controls.module.css';
import styles from './ReportSightingPage.module.css';

/**
 * Stan początkowy formularza.
 * Jeśli w adresie jest znana istota, wpisujemy ją do pola „Podejrzewany byt”,
 * a rodzaj usługi bierzemy z kategorii usługi polecanej dla tej istoty
 * (istota.usluga → usługa w services.json → jej kategoria, np. „przeganianie”).
 */
function getInitialForm(creatureSlug) {
  const creature = creatures.find((c) => c.slug === creatureSlug);
  const service = creature && services.find((s) => s.slug === creature.usluga);

  return {
    service: service ? service.kategoria : 'przeganianie',
    creature: creature ? creature.slug : '', // '' = „nie mam pewności”
    symptoms: [], // tablica zaznaczonych objawów
    notes: '',
    urgency: 'standard',
    region: 'krakow',
    address: '',
    name: '',
    phone: '',
  };
}

/**
 * Sprawdza pola wymagane. Zwraca obiekt błędów { nazwaPola: 'komunikat' }.
 * Pusty obiekt = formularz poprawny.
 */
function validate(form) {
  const errors = {};
  if (!form.address.trim()) errors.address = 'Podaj miejscowość i ulicę.';
  if (!form.name.trim()) errors.name = 'Podaj imię i nazwisko.';

  // Liczymy same cyfry, więc „+48 600 000 000” i „600000000” są poprawne
  const digits = form.phone.replace(/\D/g, '');
  if (!digits) errors.phone = 'Podaj telefon – oddzwonimy, żeby potwierdzić termin.';
  else if (digits.length < 9) errors.phone = 'Numer telefonu jest za krótki (min. 9 cyfr).';

  return errors;
}

export default function ReportSightingPage() {
  const [searchParams] = useSearchParams();

  // Funkcja w useState wykona się tylko przy pierwszym renderze (tzw. lazy initial state)
  const [form, setForm] = useState(() => getInitialForm(searchParams.get('istota')));
  const [errors, setErrors] = useState({});
  // Sygnatura przyjętego zgłoszenia – dopóki jest null, nie pokazujemy potwierdzenia
  const [caseNumber, setCaseNumber] = useState(null);

  /**
   * Zmiana jednego pola. Kopiujemy stary obiekt (...form) i podmieniamy jedno pole –
   * stanu w React nie zmieniamy bezpośrednio, zawsze tworzymy nowy obiekt.
   * Przy okazji czyścimy błąd tego pola, bo użytkownik właśnie je poprawia.
   */
  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  // Objaw zaznaczony → dopisujemy do tablicy, odznaczony → usuwamy z tablicy
  function toggleSymptom(value, isChecked) {
    const next = isChecked ? [...form.symptoms, value] : form.symptoms.filter((s) => s !== value);
    updateField('symptoms', next);
  }

  function handleSubmit(event) {
    event.preventDefault(); // bez tego przeglądarka przeładowałaby stronę

    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setCaseNumber(null);
      return;
    }

    // Tu w prawdziwej aplikacji wysłalibyśmy dane na serwer (np. fetch POST).
    // Na potrzeby projektu tylko „nadajemy sygnaturę” i pokazujemy potwierdzenie.
    const year = new Date().getFullYear();
    const number = Math.floor(100 + Math.random() * 900); // losowa liczba 100–999
    setCaseNumber(`SP-${year}/${number}`);
  }

  // ---------- Kosztorys: liczony na bieżąco z aktualnego stanu ----------
  const selectedService = findOption(SERVICE_OPTIONS, form.service);
  const estimate = {
    serviceName: selectedService.label,
    base: selectedService.price,
    urgency: findOption(URGENCY_OPTIONS, form.urgency).price,
    travel: findOption(REGION_OPTIONS, form.region).price,
  };
  estimate.total = estimate.base + estimate.urgency + estimate.travel;

  /**
   * Wspólne atrybuty pól tekstowych z walidacją – żeby nie powtarzać ich 3 razy.
   * aria-invalid i aria-describedby mówią czytnikowi ekranu, że pole ma błąd i gdzie go szukać.
   */
  function textFieldProps(name) {
    return {
      id: `zgloszenie-${name}`,
      value: form[name],
      onChange: (e) => updateField(name, e.target.value),
      className: controls.input,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `zgloszenie-${name}-error` : undefined,
    };
  }

  return (
    <>
      <PageHeader title="Zgłoś zjawisko" divider={false} />

      <section className={styles.workspace}>
        <div className={`container-wide ${styles.layout}`}>
          {/* noValidate: wyłączamy dymki przeglądarki, błędy pokazujemy sami pod polami */}
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {/* ---------- 1. Rodzaj usługi ---------- */}
            <FormSection title="Rodzaj usługi">
              <div className={styles.grid}>
                {SERVICE_OPTIONS.map((option) => (
                  <ChoiceCard
                    key={option.value}
                    name="service"
                    value={option.value}
                    checked={form.service === option.value}
                    onChange={(value) => updateField('service', value)}
                    title={option.label}
                    description={option.description}
                    meta={`od ${formatPrice(option.price)}`}
                  />
                ))}
              </div>
            </FormSection>

            {/* ---------- 2. Rozpoznanie i objawy ---------- */}
            <FormSection title="Rozpoznanie i objawy">
              <Field id="zgloszenie-istota" label="Podejrzewany byt z bestiariusza (opcjonalnie)">
                <div className={controls.selectWrapper}>
                  <select
                    id="zgloszenie-istota"
                    className={controls.select}
                    value={form.creature}
                    onChange={(e) => updateField('creature', e.target.value)}
                  >
                    <option value="">Nie mam pewności — proszę o rozpoznanie na miejscu</option>
                    {/* Lista istot z bestiariusza; w nawiasie dwa pierwsze objawy jako podpowiedź */}
                    {creatures.map((creature) => (
                      <option key={creature.slug} value={creature.slug}>
                        {creature.nazwa} ({creature.objawy.slice(0, 2).join(', ')})
                      </option>
                    ))}
                  </select>
                  <Icon name="expandMore" className={controls.selectArrow} />
                </div>
              </Field>

              {/* Grupa checkboxów ma jeden wspólny podpis – stąd role="group" + aria-labelledby */}
              <div className={styles.group} role="group" aria-labelledby="zgloszenie-objawy">
                <span id="zgloszenie-objawy" className={styles.groupLabel}>
                  Obserwowane objawy
                </span>
                <div className={styles.symptoms}>
                  {SYMPTOM_OPTIONS.map((symptom) => (
                    <CheckboxTile
                      key={symptom.value}
                      label={symptom.label}
                      checked={form.symptoms.includes(symptom.value)}
                      onChange={(isChecked) => toggleSymptom(symptom.value, isChecked)}
                    />
                  ))}
                </div>
              </div>

              <Field id="zgloszenie-opis" label="Opis sytuacji i godziny aktywności">
                <textarea
                  id="zgloszenie-opis"
                  rows={3}
                  className={controls.textarea}
                  placeholder="Opisz krótko, od kiedy występują objawy, w jakich godzinach i czy w domu są małe dzieci lub zwierzęta..."
                  value={form.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                />
              </Field>
            </FormSection>

            {/* ---------- 3. Tryb wyjazdu i dane kontaktowe ---------- */}
            <FormSection title="Tryb wyjazdu i dane kontaktowe">
              <div className={styles.grid}>
                {URGENCY_OPTIONS.map((option) => (
                  <ChoiceCard
                    key={option.value}
                    size="compact"
                    name="urgency"
                    value={option.value}
                    checked={form.urgency === option.value}
                    onChange={(value) => updateField('urgency', value)}
                    title={option.label}
                    description={option.description}
                  />
                ))}
              </div>

              <div className={styles.grid}>
                <Field id="zgloszenie-region" label="Region interwencji">
                  <div className={controls.selectWrapper}>
                    <select
                      id="zgloszenie-region"
                      className={controls.select}
                      value={form.region}
                      onChange={(e) => updateField('region', e.target.value)}
                    >
                      {REGION_OPTIONS.map((region) => (
                        <option key={region.value} value={region.value}>
                          {region.label}
                        </option>
                      ))}
                    </select>
                    <Icon name="expandMore" className={controls.selectArrow} />
                  </div>
                </Field>

                <Field id="zgloszenie-address" label="Miejscowość i ulica" error={errors.address}>
                  <input type="text" placeholder="np. Kraków, ul. Józefa 18" autoComplete="street-address" {...textFieldProps('address')} />
                </Field>

                <Field id="zgloszenie-name" label="Imię i nazwisko" error={errors.name}>
                  <input type="text" placeholder="np. Anna Kowalska" autoComplete="name" {...textFieldProps('name')} />
                </Field>

                <Field id="zgloszenie-phone" label="Telefon kontaktowy" error={errors.phone}>
                  <input type="tel" placeholder="+48 600 000 000" autoComplete="tel" {...textFieldProps('phone')} />
                </Field>
              </div>
            </FormSection>

            {/* ---------- Wysyłka ---------- */}
            <div className={styles.footer}>
              <p className={styles.footerNote}>Pełna dyskrecja. Protokół i faktura VAT na życzenie klienta.</p>
              <button type="submit" className={styles.submit}>
                <span>Wyślij zgłoszenie do dyspozytorni</span>
                <Icon name="arrowForward" className={styles.submitArrow} />
              </button>
            </div>

            {/* Potwierdzenie pojawia się dopiero po poprawnym wysłaniu (caseNumber !== null) */}
            {caseNumber && (
              <div className={styles.confirm} role="status">
                <Icon name="check" className={styles.confirmIcon} />
                <div>
                  <p className={styles.confirmLabel}>Zgłoszenie przyjęte · Sygn. {caseNumber}</p>
                  <p className={styles.confirmText}>
                    Dziękujemy. Zosia przekazała akta do zespołu dyżurnego — oddzwonimy w ciągu 15 minut w celu
                    potwierdzenia terminu wizji lokalnej.
                  </p>
                </div>
              </div>
            )}
          </form>

          {/* ---------- Prawa kolumna: kosztorys i linia pilna (przyklejone przy przewijaniu) ---------- */}
          <aside className={styles.aside} aria-label="Podsumowanie wyceny i linia pilna">
            <EstimateCard estimate={estimate} />

            <div className={styles.urgent}>
              <span className={styles.urgentBadge}>Pilna interwencja nocna</span>
              <a href="tel:+48124001974" className={styles.urgentPhone}>
                +48 12 400 19 74
              </a>
              <p className={styles.urgentText}>
                Jeśli zagrożenie dotyczy dzieci lub agresywnego bytu nocnego, zadzwoń bezpośrednio zamiast wypełniać
                formularz.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
