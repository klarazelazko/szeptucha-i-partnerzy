import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import RootLayout from '../layout/RootLayout.jsx';
import HomePage from '../pages/homepage/HomePage.jsx';
import ServicesPage from '../pages/oferta/ServicesPage.jsx';
import ServiceDetailsPage from '../pages/oferta/ServiceDetailsPage.jsx';
import BestiaryPage from '../pages/bestiariusz/BestiaryPage.jsx';
import CreatureDetailsPage from '../pages/bestiariusz/CreatureDetailsPage.jsx';
import TeamPage from '../pages/zespol/TeamPage.jsx';
import ReportSightingPage from '../pages/forms/zgloszenie/ReportSightingPage.jsx';
import ReportConfirmationPage from '../pages/forms/zgloszenie/ReportConfirmationPage.jsx';
import SchoolSignupPage from '../pages/forms/zapis-do-szkoly/SchoolSignupPage.jsx';
import NotFoundPage from '../pages/404/NotFoundPage.jsx';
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

      { path: '*', element: <NotFoundPage /> },//jak error to niech wyswietli 404
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
