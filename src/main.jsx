// START APLIKACJI: REACT MONTUJE SIE W <div id="root"> Z index.html
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppProviders from './app/providers.jsx';
import AppRouter from './app/router.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* KONTEKSTY (CONTEXT API) DOSTEPNE W CALEJ APLIKACJI */}
    <AppProviders>
      <AppRouter />
    </AppProviders>
  </StrictMode>
);
