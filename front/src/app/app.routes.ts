import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'status'
  },
  {
    path: 'status',
    loadChildren: () => import('./features/home/home.routes').then((module) => module.HOME_ROUTES)
  }
];
