/**
 * Formularz 1: Zgłoszenie zjawiska – pełna wersja wieloetapowa w Lab III.
 *
 * Już teraz odczytujemy parametr ?istota=… z adresu URL.
 * Ustawia go przycisk „To chyba u mnie” w bestiariuszu,
 * dzięki czemu formularz otwiera się z wybraną istotą.
 */
import { useSearchParams } from 'react-router-dom';
import PlaceholderPage from '../../../components/PlaceholderPage.jsx';
import creatures from '../../../data/creatures.json';

export default function ReportSightingPage() {
  const [searchParams] = useSearchParams();
  const creatureSlug = searchParams.get('istota');
  // find zwraca undefined, gdy w URL nie ma istoty albo slug jest błędny
  const creature = creatures.find((c) => c.slug === creatureSlug);

  return (
    <PlaceholderPage title="Zgłoszenie zjawiska" lab="Lab III">
      {creature && (
        <p>
          Wybrana istota: <strong>{creature.nazwa}</strong>. Zostanie przekazana do formularza.
        </p>
      )}
    </PlaceholderPage>
  );
}
