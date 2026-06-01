import { createBrowserRouter } from 'react-router';
import { Root } from '@/app/Root';
import { Home } from '@/app/pages/Home';
import { Stats } from '@/app/pages/Stats';
import { Reminders } from '@/app/pages/Reminders';
import { Profile } from '@/app/pages/Profile';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'stats', Component: Stats },
      { path: 'reminders', Component: Reminders },
      { path: 'profile', Component: Profile },
    ],
  },
]);
