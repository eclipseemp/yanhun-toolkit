import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import DamageCalcPage from './pages/DamageCalcPage';
import HemingPage from './pages/HemingPage';
import ReforgePage from './pages/ReforgePage';
import NotFoundPage from './pages/NotFoundPage';

const router = createBrowserRouter([{
  path: '/',
  element: <Layout />,
  children: [
    { index: true, element: <Navigate to="/damage" replace /> },
    { path: 'damage', element: <DamageCalcPage /> },
    { path: 'heming', element: <HemingPage /> },
    { path: 'reforge', element: <ReforgePage /> },
    { path: '*', element: <NotFoundPage /> },
  ],
}]);

export default function App() { return <RouterProvider router={router} />; }