import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component').then(m => m.AuthLayoutComponent),
    loadChildren: () => import('./features/auth/auth.routes').then(r => r.authRoutes)
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full'
      },
      {
        path: 'home',
        loadChildren: () => import('./features/home/home.routes').then(r => r.homeRoutes)
      },
      {
        path: 'catalog',
        loadChildren: () => import('./features/catalog/catalog.routes').then(r => r.catalogRoutes)
      },
      {
        path: 'product',
        loadChildren: () => import('./features/product/product.routes').then(r => r.productRoutes)
      },
      {
        path: 'cart',
        loadChildren: () => import('./features/cart/cart.routes').then(r => r.cartRoutes)
      },
      {
        path: 'favorites',
        loadChildren: () => import('./features/favorites/favorites.routes').then(r => r.favoritesRoutes)
      },
      {
        path: 'session',
        loadChildren: () => import('./features/session/session.routes').then(r => r.sessionRoutes)
      },
      {
        path: 'not-found',
        loadComponent: () => import('./features/home/pages/home-page.component').then(m => m.HomePageComponent)
      },
      {
        path: 'unauthorized',
        loadComponent: () => import('./features/home/pages/home-page.component').then(m => m.HomePageComponent)
      },
      {
        path: '**',
        redirectTo: '/not-found'
      }
    ]
  }
];
