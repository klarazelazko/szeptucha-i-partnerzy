/**
 * Widok biznesowy 2: BESTIARIUSZ SŁOWIAŃSKI
 * Wyszukiwarka (po nazwie, objawach i opisie) + filtry po typie i charakterze.
 * Tak jak w Ofercie, stan filtrów żyje w adresie URL (useSearchParams),
 * np. /bestiariusz?q=mokre&typ=wodna
 */
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import PageHeader from '../../components/PageHeader.jsx';
import FilterChips from '../../components/FilterChips.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import Button from '../../components/Button.jsx';
import CreatureCard from './CreatureCard.jsx';
import creatures from '../../data/creatures.json';
import { CREATURE_TYPES, CREATURE_CHARACTERS } from '../../data/dictionaries.js';
import { normalizeText } from '../../utils/format.js';
import styles from '../../styles/catalog.module.css';

const SORT_OPTIONS = {
  nazwa: { label: 'Alfabetycznie', compare: (a, b) => a.nazwa.localeCompare(b.nazwa, 'pl') },
  'zagrozenie-malejaco': { label: 'Najgroźniejsze', compare: (a, b) => b.poziomZagrozenia - a.poziomZagrozenia },
  'zagrozenie-rosnaco': { label: 'Najłagodniejsze', compare: (a, b) => a.poziomZagrozenia - b.poziomZagrozenia },
};

/** Czy istota pasuje do wpisanej frazy? Szukamy w nazwie, objawach i opisie. */
function matchesQuery(creature, query) {
  if (!query) return true;
  const haystack = normalizeText([creature.nazwa, creature.opis, ...creature.objawy].join(' '));
  return haystack.includes(normalizeText(query.trim()));
}

export default function BestiaryPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const type = searchParams.get('typ') ?? '';
  const character = searchParams.get('charakter') ?? '';
  const sort = SORT_OPTIONS[searchParams.get('sort')] ? searchParams.get('sort') : 'nazwa';

  function updateParam(name, value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(name, value);
    } else {
      next.delete(name);
    }
    setSearchParams(next, { replace: true });
  }

  function resetFilters() {
    setSearchParams({}, { replace: true });
  }

  const visibleCreatures = useMemo(() => {
    return creatures
      .filter((c) => matchesQuery(c, query))
      .filter((c) => (type ? c.typ === type : true))
      .filter((c) => (character ? c.charakter === character : true))
      .sort(SORT_OPTIONS[sort].compare);
  }, [query, type, character, sort]);

  /**
   * Liczniki przy filtrach uwzględniają POZOSTAŁE aktywne filtry,
   * np. licznik „Wodna” pokazuje, ile istot wodnych pasuje do wpisanej frazy i charakteru.
   */
  const typeOptions = Object.entries(CREATURE_TYPES).map(([value, label]) => ({
    value,
    label,
    count: creatures.filter(
      (c) => c.typ === value && matchesQuery(c, query) && (!character || c.charakter === character)
    ).length,
  }));

  const characterOptions = Object.entries(CREATURE_CHARACTERS).map(([value, label]) => ({
    value,
    label,
    count: creatures.filter(
      (c) => c.charakter === value && matchesQuery(c, query) && (!type || c.typ === type)
    ).length,
  }));

  const hasActiveFilters = query || type || character;

  return (
    <div className="container">
      <PageHeader kicker="Baza wiedzy" title="Bestiariusz słowiański">
        Coś stuka po nocy, mleko kwaśnieje, a skarpetki znikają? Wpisz objaw
        i sprawdź, kto mógł się u Ciebie zadomowić.
      </PageHeader>

      <div className={styles.layout}>
        <aside className={styles.filters} aria-label="Wyszukiwarka i filtry bestiariusza">
          <h2 className={styles.filtersTitle}>Szukaj istoty</h2>

          <div className={styles.field}>
            <label htmlFor="q" className={styles.fieldLabel}>
              Nazwa lub objaw
            </label>
            {/* type="search" daje w przeglądarce przycisk „×” do czyszczenia pola */}
            <input
              id="q"
              type="search"
              className={styles.input}
              placeholder="np. mokre ślady, pech…"
              value={query}
              onChange={(e) => updateParam('q', e.target.value)}
            />
          </div>

          <FilterChips
            label="Typ"
            options={typeOptions}
            value={type}
            onChange={(value) => updateParam('typ', value)}
          />

          <FilterChips
            label="Charakter"
            options={characterOptions}
            value={character}
            onChange={(value) => updateParam('charakter', value)}
          />

          {hasActiveFilters && (
            <Button variant="secondary" onClick={resetFilters}>
              Wyczyść filtry
            </Button>
          )}
        </aside>

        <section aria-label="Lista istot">
          <div className={styles.toolbar}>
            <p className={styles.resultCount} aria-live="polite">
              Znaleziono <strong>{visibleCreatures.length}</strong> z {creatures.length} istot
            </p>
            <label className={styles.sort}>
              Sortuj:
              <select
                className={styles.select}
                value={sort}
                onChange={(e) => updateParam('sort', e.target.value === 'nazwa' ? '' : e.target.value)}
              >
                {Object.entries(SORT_OPTIONS).map(([value, option]) => (
                  <option key={value} value={value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {visibleCreatures.length > 0 ? (
            <ul className={styles.grid}>
              {visibleCreatures.map((creature) => (
                <li key={creature.slug}>
                  <CreatureCard creature={creature} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="Nie znamy takiej istoty">
              <p>
                Może to coś nowego? Opisz objawy w zgłoszeniu, a Babka Hela sprawdzi to osobiście.
              </p>
              <Button to="/zgloszenie">Zgłoś zjawisko</Button>
            </EmptyState>
          )}
        </section>
      </div>
    </div>
  );
}
