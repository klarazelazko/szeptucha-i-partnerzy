import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import PageHeader from '../../components/PageHeader.jsx';
import FilterChips from '../../components/FilterChips.jsx';
import SortSelect from '../../components/SortSelect.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import ServiceCard from './ServiceCard.jsx';
import services from '../../data/services.json';
import { SERVICE_CATEGORIES } from '../../data/dictionaries.js';
import { formatPrice } from '../../utils/format.js';
import styles from '../../styles/catalog.module.css';

// OFERTA /oferta: LISTA USLUG, FILTRY (KATEGORIA, CENA), SORTOWANIE
// FILTRY W URL (useSearchParams), NIE W useState: LINK DA SIE WYSLAC, DZIALA „WSTECZ” I ODSWIEZENIE

// ZAKRES SUWAKA LICZONY Z DANYCH
const PRICES = services.map((s) => s.cenaBazowa);
const MIN_PRICE = Math.min(...PRICES);
const MAX_PRICE = Math.max(...PRICES);

// compare DLA sort(): WYNIK < 0 → A PRZED B
const SORT_OPTIONS = {
  domyslnie: { label: 'Polecane', compare: () => 0 }, // 0 = kolejnosc z JSON-a
  'cena-rosnaco': { label: 'Cena: rosnąco', compare: (a, b) => a.cenaBazowa - b.cenaBazowa },
  'cena-malejaco': { label: 'Cena: malejąco', compare: (a, b) => b.cenaBazowa - a.cenaBazowa },
  trudnosc: { label: 'Trudność: malejąco', compare: (a, b) => b.trudnosc - a.trudnosc },
};

export default function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // odczyt z URL + wartosci domyslne; zly ?sort → domyslne
  const category = searchParams.get('kategoria') ?? '';
  const maxPrice = Number(searchParams.get('maxCena')) || MAX_PRICE;
  const sort = SORT_OPTIONS[searchParams.get('sort')] ? searchParams.get('sort') : 'domyslnie';

  // zmienia jeden parametr; pusty usuwa go z adresu
  // replace: true – suwak nie robi setek wpisow w historii
  function updateParam(name, value) {
    const next = new URLSearchParams(searchParams);
    if (value === '' || value === null) {
      next.delete(name);
    } else {
      next.set(name, value);
    }
    setSearchParams(next, { replace: true });
  }

  function resetFilters() {
    setSearchParams({}, { replace: true });
  }

  // useMemo: przelicza tylko przy zmianie filtrow
  // filter() zwraca nowa tablice, wiec sort() nie rusza services
  const visibleServices = useMemo(() => {
    return services
      .filter((service) => (category ? service.kategoria === category : true))
      .filter((service) => service.cenaBazowa <= maxPrice)
      .sort(SORT_OPTIONS[sort].compare);
  }, [category, maxPrice, sort]);

  // liczniki przy filtrach (z uwzglednieniem ceny)
  const categoryOptions = Object.entries(SERVICE_CATEGORIES).map(([value, info]) => ({
    value,
    label: info.label,
    count: services.filter((s) => s.kategoria === value && s.cenaBazowa <= maxPrice).length,
  }));

  return (
    <>
      <PageHeader title="Oferta" />

      <section className={styles.workspace}>
        <div className={`container-wide ${styles.layout}`}>
          {/* FILTRY */}
          <aside className={styles.filters} aria-label="Filtry oferty">
            <div className={styles.filtersHeader}>
              <h2 className={styles.filtersTitle}>Filtry</h2>
              <button type="button" className={styles.resetButton} onClick={resetFilters}>
                Resetuj
              </button>
            </div>

            <div className={styles.filterGroup}>
              <FilterChips
                label="Kategoria"
                options={categoryOptions}
                value={category}
                onChange={(value) => updateParam('kategoria', value)}
              />
            </div>

            <div className={`${styles.field} ${styles.filterGroup}`}>
              <div className={styles.rangeHeader}>
                <label htmlFor="maxCena" className={styles.fieldLabel}>
                  Cena bazowa do
                </label>
                <span className={styles.rangeValue}>{formatPrice(maxPrice)}</span>
              </div>
              <input
                id="maxCena"
                type="range"
                className={styles.range}
                min={MIN_PRICE}
                max={MAX_PRICE}
                step={10}
                value={maxPrice}
                onChange={(e) => {
                  const value = Number(e.target.value);
                  // maksimum = brak filtra
                  updateParam('maxCena', value === MAX_PRICE ? '' : value);
                }}
              />
              <div className={styles.rangeScale} aria-hidden="true">
                <span>{formatPrice(MIN_PRICE)}</span>
                <span>{formatPrice(MAX_PRICE)}</span>
              </div>
            </div>
          </aside>

          {/* WYNIKI */}
          <div className={styles.results}>
            <div className={styles.toolbar}>
              {/* aria-live: czytnik oglosi nowa liczbe wynikow */}
              <p className={styles.resultCount} aria-live="polite">
                Znaleziono <strong>{visibleServices.length}</strong> z {services.length} usług
              </p>
              <SortSelect
                id="sort"
                options={SORT_OPTIONS}
                value={sort}
                onChange={(value) => updateParam('sort', value === 'domyslnie' ? '' : value)}
              />
            </div>

            {visibleServices.length > 0 ? (
              <ul className={styles.grid} aria-label="Lista usług">
                {visibleServices.map((service) => (
                  <li key={service.slug}>
                    <ServiceCard service={service} />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState tone="dark" title="Nic tu nie straszy">
                <p>Żadna usługa nie pasuje do filtrów. Spróbuj podnieść limit ceny.</p>
                <button type="button" className={styles.outlineButton} onClick={resetFilters}>
                  Pokaż całą ofertę
                </button>
              </EmptyState>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
