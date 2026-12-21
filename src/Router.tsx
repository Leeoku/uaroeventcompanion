import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { EventPage } from './pages/Event.page';

const router = createBrowserRouter([
  {
    path: '/',
    element: <EventPage />,
  },
  {
    path: '/:eventId',
    element: <EventPage />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
