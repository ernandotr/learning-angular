import { Routes } from '@angular/router';
import { Home } from './screens/home/home';
import { Counter } from './screens/counter/counter';
import { Tasks } from './screens/tasks/tasks';


export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'counter',
    loadComponent: () => import('./screens/counter/counter').then(m => m.Counter)
  },
  {
    path: 'tasks',
    loadComponent() {
      return import('./screens/tasks/tasks').then(m => m.Tasks);
    },
  }
];
