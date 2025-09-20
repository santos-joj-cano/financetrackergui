import { createBrowserRouter } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import Home from '../components/Home';
import About from '../components/About';
import Contact from '../components/Contact';
import NotFound, { NotFoundF } from '../components/NotFound';
import FreeUserLayout from '../layouts/FreeuserLayout';
import Plans from '../components/Plans';
import SignIn from '../components/SignIn';
import SignUp from '../components/SignUp';
import Updates from '../components/Updates';
import Support from '../components/Support';
import HappyCustomers from '../components/HappyCustomers';
import FreeUserSettings from '../components/FreeUserSettings';
import FreeUserSummary from '../components/FreeUserSummary';
import FreeUserTransactions from '../components/FreeUserTransactions';
import FreeUserCategories from '../components/FreeUserCategories';
import FreeUserReportsTrends from '../components/FreeUserReportsTrends';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path: 'plans',
        element: <Plans />,
      },
      {
        path: 'sign-in',
        element: <SignIn />,
      },
      {
        path: 'sign-up',
        element: <SignUp />,
      },
      {
        path: 'updates',
        element: <Updates />,
      },
      {
        path: 'support',
        element: <Support />,
      },
      {
        path: 'happy-customers',
        element: <HappyCustomers />,
      },
      // Agrega esta ruta comodín para atrapar cualquier URL no válida bajo '/'
      // Esto asegura que si una URL no coincide con Free, aún obtienes el NotFound principal
      // {
      //   path: '*',
      //   element: <NotFound />,
      // }
    ],
    errorElement: <NotFound />,
  },
  // More layouts
  {
    path: '/free',
    element: <FreeUserLayout />, // Este es el layout principal para el área de usuario
    children: [
      {
        index: true, // Esta es la ruta para '/free'
        element: <FreeUserSummary />,
      },
      {
        path: "transactions",
        element: <FreeUserTransactions />,
      },
      {
        path: "categories",
        element: <FreeUserCategories />,
      },
      {
        path: "reports-trends",
        element: <FreeUserReportsTrends />,
      },
      {
        path: "settings",
        element: <FreeUserSettings />,
      },
      {
        path: '*',
        element: <NotFoundF />,
      }
    ],
  },
]);

export default router;