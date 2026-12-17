// START APLIKACJI: REACT MONTUJE SIE W <div id="root"> Z index.html
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppRouter from './helpers/router.jsx';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppRouter />
  </StrictMode>
);
