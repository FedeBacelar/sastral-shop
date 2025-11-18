import { Routes } from '@angular/router';

export const sessionRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/session-page.component').then(m => m.SessionPageComponent)
  }
];

