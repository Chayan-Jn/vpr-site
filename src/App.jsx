import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import HomePage from './HomePage';
import Services from './Services';
import Clients from './Clients';
import Portfolio from './Portfolio';
import AboutPage from './AboutPage';
import Contact from './Contact';  // ✅ Correct import (no need to add .jsx)
import './App.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/home',
    element: <HomePage />,
  },
  {
    path: '/services',
    element: <Services />,
  },
  {
    path: '/clients',
    element: <Clients />,
  },
  {
    path: '/portfolio',
    element: <Portfolio />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/contact',
    element: <Contact />,
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
