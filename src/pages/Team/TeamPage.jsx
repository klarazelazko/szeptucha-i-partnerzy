/** Zespół – wersja tymczasowa: prosta lista z team.json (pełny widok w Lab II). */
import PlaceholderPage from '../../components/PlaceholderPage.jsx';
import team from '../../data/team.json';

export default function TeamPage() {
  return (
    <PlaceholderPage title="Szeptuchy i specjaliści" lab="Lab II">
      <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem' }}>
        {team.map((person) => (
          <li key={person.slug}>
            <strong>{person.imie}</strong> – {person.rola}
          </li>
        ))}
      </ul>
    </PlaceholderPage>
  );
}
