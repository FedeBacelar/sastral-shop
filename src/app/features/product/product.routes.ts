import { Routes } from '@angular/router';

export const productRoutes: Routes = [
  {
    path: ':id',
    loadComponent: () => import('./pages/product-detail-page.component').then(m => m.ProductDetailPageComponent)
  }
];

