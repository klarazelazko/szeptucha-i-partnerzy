// Punkt wejścia aplikacji: montujemy Reacta w <div id="root"> z index.html.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppProviders from './app/providers.jsx';
import AppRouter from './app/router.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Providers opakowują całą aplikację (motyw, użytkownik, koszyk – w kolejnych labach) */}
    <AppProviders>
      <AppRouter />
    </AppProviders>
  </StrictMode>
);
