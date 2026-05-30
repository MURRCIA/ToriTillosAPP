import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const tabsRoutes: Routes = [
  {
    path: 'tabs',
    loadComponent: () => import('./tabs.page').then((m) => m.TabsPage),
    canActivate: [authGuard],
    children: [
      {
        path: 'home',
        loadComponent: () => import('../home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'catalog',
        loadComponent: () => import('../catalog/catalog.page').then((m) => m.CatalogPage),
      },
      {
        path: 'cart',
        loadComponent: () => import('../cart/cart.page').then((m) => m.CartPage),
      },
      {
        path: 'profile',
        loadComponent: () => import('../profile/profile.page').then((m) => m.ProfilePage),
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('../product-detail/product-detail.page').then((m) => m.ProductDetailPage),
    canActivate: [authGuard],
  },
];
