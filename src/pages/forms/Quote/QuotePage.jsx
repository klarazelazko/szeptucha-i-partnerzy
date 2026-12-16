import { useSearchParams } from 'react-router-dom';
import PlaceholderPage from '../../../components/PlaceholderPage.jsx';
import services from '../../../data/services.json';

// Kalkulator wyceny – na razie strona „w przygotowaniu”; czyta ?usluga= z adresu
export default function QuotePage() {
  const [searchParams] = useSearchParams();
  const service = services.find((s) => s.slug === searchParams.get('usluga'));

  return (
    <PlaceholderPage title="Kalkulator wyceny" lab="Lab III">
      {service && (
        <p>
          Wybrana usługa: <strong>{service.nazwa}</strong>.
        </p>
      )}
    </PlaceholderPage>
  );
}
