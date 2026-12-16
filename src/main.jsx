// Start aplikacji: React montuje się w <div id="root"> z index.html
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppProviders from './app/providers.jsx';
import AppRouter from './app/router.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* konteksty (Context API) dostępne w całej aplikacji */}
    <AppProviders>
      <AppRouter />
    </AppProviders>
  </StrictMode>
);
