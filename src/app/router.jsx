import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import RootLayout from '../layout/RootLayout.jsx';
import HomePage from '../pages/Home/HomePage.jsx';
import ServicesPage from '../pages/Services/ServicesPage.jsx';
import ServiceDetailsPage from '../pages/Services/ServiceDetailsPage.jsx';
import BestiaryPage from '../pages/Bestiary/BestiaryPage.jsx';
import CreatureDetailsPage from '../pages/Bestiary/CreatureDetailsPage.jsx';
import TeamPage from '../pages/Team/TeamPage.jsx';
import ReportSightingPage from '../pages/forms/ReportSighting/ReportSightingPage.jsx';
import ReportConfirmationPage from '../pages/forms/ReportSighting/ReportConfirmationPage.jsx';
import SchoolSignupPage from '../pages/forms/SchoolSignup/SchoolSignupPage.jsx';
import NotFoundPage from '../pages/NotFound/NotFoundPage.jsx';
//DOPISAC WIDOKI JAK BEDA GOTOWE DLA /dla-klienta/wycena, /dla-klienta/wizyta, /dla-klienta/zgoda, /dla-klienta/reklamacja /dla-klienta/kontorla


//ZAGNIEZDZONE W ROUTERZE ADRESY DO WIDOKOW
const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <NotFoundPage />, //jak bedzie error to niech wyswietli 404
    handle: { crumb: 'Start' },
    children: [
      { index: true, element: <HomePage /> }, //true= widok wsywietlany pod samym /

      {
        path: 'oferta',
        handle: { crumb: 'Oferta' },
        children: [
          { index: true, element: <ServicesPage /> }, //czyli /oferta
          { path: ':slug', element: <ServiceDetailsPage /> }, //czyli /oferta/:slug (podstrona)
        ],
      },

      {
        path: 'bestiariusz',
        handle: { crumb: 'Bestiariusz' },
        children: [
          { index: true, element: <BestiaryPage /> },
          { path: ':slug', element: <CreatureDetailsPage /> },
        ],
      },

      { path: 'zespol', element: <TeamPage />, handle: { crumb: 'Zespół' } },

      {
        path: 'zgloszenie',
        handle: { crumb: 'Zgłoszenie zjawiska' },
        children: [
          { index: true, element: <ReportSightingPage /> },
          { path: 'potwierdzenie', element: <ReportConfirmationPage />, handle: { crumb: 'Potwierdzenie' } },
        ],
      },
     
      
      { path: 'szkola', element: <SchoolSignupPage />, handle: { crumb: 'Szkoła Szeptania' } },

      { path: '*', element: <NotFoundPage />, handle: { dark: true } },//jak error to niech wyswietli 404
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
