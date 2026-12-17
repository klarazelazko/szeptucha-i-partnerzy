import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

import PageHeader from '../../../components/PageHeader.jsx';
import Icon from '../../../components/ui/Icon.jsx';
import FormSection from '../../../components/formularze/FormSection.jsx';
import Field from '../../../components/formularze/Field.jsx';
import ChoiceCard from '../../../components/formularze/ChoiceCard.jsx';
import CheckboxTile from '../../../components/formularze/CheckboxTile.jsx';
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
import { formatPrice } from '../../../helpers/utils.js';

import controls from '../../../components/formularze/controls.module.css';
import styles from './ReportSightingPage.module.css';

// FORMULARZ /zgloszenie: USLUGA → OBJAWY → WYJAZD I KONTAKT; PO PRAWEJ KOSZTORYS
// - CALY FORMULARZ W JEDNYM OBIEKCIE STANU `form`, POLA KONTROLOWANE (value + onChange)
// - KOSZTORYS TO NIE STAN: LICZONY Z `form` PRZY KAZDYM RENDERZE
// - ?istota=slug (Z BESTIARIUSZA) WYPELNIA BYT I USLUGE NA STARCIE
// - PO WYSLANIU navigate DO /zgloszenie/potwierdzenie Z DANYMI W state

// STAN STARTOWY; ZNANA ISTOTA → JEJ USLUGA → KATEGORIA (NP. „PRZEGANIANIE”)
function getInitialForm(creatureSlug) {
  const creature = creatures.find((c) => c.slug === creatureSlug);
  const service = creature && services.find((s) => s.slug === creature.usluga);

  return {
    service: service ? service.kategoria : 'przeganianie',
    creature: creature ? creature.slug : '', // '' = „nie mam pewnosci”
    symptoms: [], // tablica zaznaczonych objawow
    notes: '',
    urgency: 'standard',
    region: 'krakow',
    address: '',
    name: '',
    phone: '',
  };
}

// WALIDACJA: ZWRACA { pole: 'komunikat' }, PUSTY OBIEKT = OK
function validate(form) {
  const errors = {};
  if (!form.address.trim()) errors.address = 'Podaj miejscowość i ulicę.';
  if (!form.name.trim()) errors.name = 'Podaj imię i nazwisko.';

  const digits = form.phone.replace(/\D/g, ''); // same cyfry: spacje i + nie przeszkadzaja
  if (!digits) errors.phone = 'Podaj telefon – oddzwonimy, żeby potwierdzić termin.';
  else if (digits.length < 9) errors.phone = 'Numer telefonu jest za krótki (min. 9 cyfr).';

  return errors;
}

export default function ReportSightingPage() {
  const [searchParams] = useSearchParams();

  // funkcja w useState: liczy sie tylko przy pierwszym renderze
  const [form, setForm] = useState(() => getInitialForm(searchParams.get('istota')));
  const [errors, setErrors] = useState({});
  // navigate: przejscie na inna strone z kodu
  const navigate = useNavigate();

  // nowy obiekt (kopia + jedno pole), bo stanu nie zmienia sie bezposrednio; [name] = pole o tej nazwie
  // przy okazji czysci blad tego pola
  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  // zaznaczony → dopisz, odznaczony → usun z tablicy
  function toggleSymptom(value, isChecked) {
    const next = isChecked ? [...form.symptoms, value] : form.symptoms.filter((s) => s !== value);
    updateField('symptoms', next);
  }

  // kosztorys liczony z biezacego stanu (nie osobny useState)
  const selectedService = findOption(SERVICE_OPTIONS, form.service);
  const estimate = {
    serviceName: selectedService.label,
    base: selectedService.price,
    urgency: findOption(URGENCY_OPTIONS, form.urgency).price,
    travel: findOption(REGION_OPTIONS, form.region).price,
  };
  estimate.total = estimate.base + estimate.urgency + estimate.travel;

  function handleSubmit(event) {
    event.preventDefault(); // bez przeladowania strony

    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; // sa bledy → zostajemy

    // brak backendu – tu bylby fetch POST
    // state: dane doczepione do przejscia, niewidoczne w adresie
    navigate('/zgloszenie/potwierdzenie', {
      state: {
        serviceName: estimate.serviceName,
        urgencyLabel: findOption(URGENCY_OPTIONS, form.urgency).shortLabel,
        regionLabel: findOption(REGION_OPTIONS, form.region).shortLabel,
        total: estimate.total,
      },
    });
  }

  // wspolne propsy pol tekstowych (rozkladane przez {...textFieldProps('x')})
  // aria-invalid / aria-describedby: czytnik wie, ze jest blad i gdzie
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
          {/* noValidate: bez dymkow przegladarki, bledy pokazujemy sami */}
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {/* 1. USLUGA */}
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

            {/* 2. OBJAWY */}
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
                    {/* w nawiasie dwa pierwsze objawy */}
                    {creatures.map((creature) => (
                      <option key={creature.slug} value={creature.slug}>
                        {creature.nazwa} ({creature.objawy.slice(0, 2).join(', ')})
                      </option>
                    ))}
                  </select>
                  <Icon name="expandMore" className={controls.selectArrow} />
                </div>
              </Field>

              {/* role="group" + aria-labelledby: wspolny podpis checkboxow */}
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

            {/* 3. WYJAZD I KONTAKT */}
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

            <div className={styles.footer}>
              <p className={styles.footerNote}>Pełna dyskrecja. Protokół i faktura VAT na życzenie klienta.</p>
              <button type="submit" className={styles.submit}>
                <span>Wyślij zgłoszenie do dyspozytorni</span>
                <Icon name="arrowForward" className={styles.submitArrow} />
              </button>
            </div>

          </form>

          {/* PRAWA KOLUMNA (sticky): KOSZTORYS I LINIA PILNA */}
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
