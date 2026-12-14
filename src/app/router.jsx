/**
 * Konfiguracja routingu aplikacji (React Router v7).
 *
 * Wszystkie widoki są ZAGNIEŻDŻONE pod RootLayout – layout renderuje
 * wspólne elementy (nagłówek, menu, stopka), a w miejscu <Outlet />
 * wstawia aktualny widok dopasowany do adresu URL.
 *
 * Pole `handle.crumb` to etykieta okruszka – wykorzysta ją komponent
 * Breadcrumbs w Lab II (odczyta ją przez hook useMatches()).
 */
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
import QuotePage from '../pages/forms/Quote/QuotePage.jsx';
import BookingPage from '../pages/forms/Booking/BookingPage.jsx';
import ConsentPage from '../pages/forms/Consent/ConsentPage.jsx';
import SchoolSignupPage from '../pages/forms/SchoolSignup/SchoolSignupPage.jsx';
import ComplaintPage from '../pages/forms/Complaint/ComplaintPage.jsx';
import AccountPage from '../pages/Account/AccountPage.jsx';
import NotFoundPage from '../pages/NotFound/NotFoundPage.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    // errorElement łapie błędy renderowania w dowolnym widoku podrzędnym
    errorElement: <NotFoundPage />,
    handle: { crumb: 'Start' },
    children: [
      // index: true = widok wyświetlany pod samym "/"
      { index: true, element: <HomePage /> },

      {
        path: 'oferta',
        handle: { crumb: 'Oferta' },
        children: [
          { index: true, element: <ServicesPage /> },
          // :slug to parametr dynamiczny, odczytywany w widoku przez useParams()
          { path: ':slug', element: <ServiceDetailsPage /> },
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

      // Sześć formularzy (pełne wersje w Lab III–IV)
      {
        path: 'zgloszenie',
        handle: { crumb: 'Zgłoszenie zjawiska' },
        children: [
          { index: true, element: <ReportSightingPage /> },
          // ekran „Zgłoszenie zostało przyjęte” – tu przenosi formularz po wysłaniu
          { path: 'potwierdzenie', element: <ReportConfirmationPage />, handle: { crumb: 'Potwierdzenie' } },
        ],
      },
      { path: 'wycena', element: <QuotePage />, handle: { crumb: 'Wycena' } },
      { path: 'wizyta', element: <BookingPage />, handle: { crumb: 'Rezerwacja wizyty' } },
      { path: 'zgoda', element: <ConsentPage />, handle: { crumb: 'Zgoda i wywiad' } },
      // Szkoła Szeptania: opis, kalendarz zjazdów i formularz zapisu na jednej stronie
      { path: 'szkola', element: <SchoolSignupPage />, handle: { crumb: 'Szkoła Szeptania' } },
      { path: 'reklamacja', element: <ComplaintPage />, handle: { crumb: 'Reklamacja' } },

      { path: 'konto', element: <AccountPage />, handle: { crumb: 'Moje zgłoszenia' } },

      // "*" dopasowuje każdy adres, którego nie obsłużyła żadna trasa wyżej → 404
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
