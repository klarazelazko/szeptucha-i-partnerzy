import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import PageHeader from '../../components/PageHeader.jsx';
import FilterChips from '../../components/FilterChips.jsx';
import SortSelect from '../../components/SortSelect.jsx';
import NotFoundPage from '../NotFound/NotFoundPage.jsx';
import CreatureCard from './CreatureCard.jsx';
import creatures from '../../data/creatures.json';
import { CREATURE_TYPES, CREATURE_CHARACTERS } from '../../data/dictionaries.js';
import { normalizeText } from '../../utils/format.js';
import styles from '../../styles/catalog.module.css';

// BESTIARIUSZ /bestiariusz: WYSZUKIWARKA + FILTRY (TYP, CHARAKTER) + SORTOWANIE
// FILTRY W URL (useSearchParams), NP. /bestiariusz?q=mokre&typ=wodna

// localeCompare(…, 'pl'): SORTOWANIE Z POLSKIMI LITERAMI WE WLASCIWEJ KOLEJNOSCI
const SORT_OPTIONS = {
  nazwa: { label: 'Alfabetycznie', compare: (a, b) => a.nazwa.localeCompare(b.nazwa, 'pl') },
  'zagrozenie-malejaco': { label: 'Zagrożenie: malejąco', compare: (a, b) => b.poziomZagrozenia - a.poziomZagrozenia },
  'zagrozenie-rosnaco': { label: 'Zagrożenie: rosnąco', compare: (a, b) => a.poziomZagrozenia - b.poziomZagrozenia },
};

// SZUKA FRAZY W NAZWIE, OPISIE I OBJAWACH (BEZ POLSKICH ZNAKOW)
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

  // pusty value usuwa parametr; replace: bez nowego wpisu w historii przy kazdej literze
  function updateParam(name, value) {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(name, value);
    } else {
      next.delete(name);
    }
    setSearchParams(next, { replace: true });
  }

  // szukanie dopiero po Enterze, nie przy kazdej literze
  function handleSearch(event) {
    event.preventDefault(); // formularz nie przeladowuje strony
    const text = new FormData(event.currentTarget).get('q').trim();
    const next = new URLSearchParams(searchParams);
    if (text) {
      next.set('q', text);
    } else {
      next.delete('q');
    }
    // bez replace: nowy wpis w historii, „wstecz” wraca do poprzedniej listy (tez z 404)
    setSearchParams(next);
  }

  function resetFilters() {
    setSearchParams({}, { replace: true });
  }

  // useMemo: przelicza tylko przy zmianie filtrow
  const visibleCreatures = useMemo(() => {
    return creatures
      .filter((c) => matchesQuery(c, query))
      .filter((c) => (type ? c.typ === type : true))
      .filter((c) => (character ? c.charakter === character : true))
      .sort(SORT_OPTIONS[sort].compare);
  }, [query, type, character, sort]);

  // liczniki uwzgledniaja pozostale filtry (np. „Wodna” = wodne pasujace do frazy i charakteru)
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

  // brak wynikow → strona 404
  if (visibleCreatures.length === 0) {
    return <NotFoundPage />;
  }

  return (
    <>
      <PageHeader title="Bestiariusz" />

      <section className={styles.workspace}>
        <div className={`container-wide ${styles.layout}`}>
          <aside className={styles.filters} aria-label="Wyszukiwarka i filtry bestiariusza">
            <div className={styles.filtersHeader}>
              <h2 className={styles.filtersTitle}>Szukaj istoty</h2>
              <button type="button" className={styles.resetButton} onClick={resetFilters}>
                Resetuj
              </button>
            </div>

            {/* FORMULARZ: ENTER WYSYLA FRAZE DO ADRESU (?q=); PISANIE NIC NIE ZMIENIA */}
            <form className={`${styles.field} ${styles.filterGroup}`} onSubmit={handleSearch} role="search">
              <label htmlFor="q" className={styles.fieldLabel}>
                Nazwa lub objaw
              </label>
              {/* defaultValue: pole niekontrolowane; key={query} odswieza je po „Resetuj” i „wstecz” */}
              <input
                key={query}
                id="q"
                name="q"
                type="search"
                className={styles.input}
                placeholder="np. mokre ślady, pech… i Enter"
                defaultValue={query}
              />
            </form>

            <div className={styles.filterGroup}>
              <FilterChips
                label="Typ"
                options={typeOptions}
                value={type}
                onChange={(value) => updateParam('typ', value)}
              />
            </div>

            <div className={styles.filterGroup}>
              <FilterChips
                label="Charakter"
                options={characterOptions}
                value={character}
                onChange={(value) => updateParam('charakter', value)}
              />
            </div>
          </aside>

          <div className={styles.results}>
            <div className={styles.toolbar}>
              <p className={styles.resultCount} aria-live="polite">
                Znaleziono <strong>{visibleCreatures.length}</strong> z {creatures.length} istot
              </p>
              <SortSelect
                id="sort"
                options={SORT_OPTIONS}
                value={sort}
                onChange={(value) => updateParam('sort', value === 'nazwa' ? '' : value)}
              />
            </div>

            <ul className={styles.grid} aria-label="Lista istot">
              {visibleCreatures.map((creature) => (
                <li key={creature.slug}>
                  <CreatureCard creature={creature} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
