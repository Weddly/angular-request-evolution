import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'http-base',
    loadComponent: () => import('./pages/http-base').then((m) => m.HttpBase),
  },
  {
    path: 'rxjs-base',
    loadComponent: () => import('./pages/rxjs-base').then((m) => m.RxjsBase),
  },
  {
    path: 'rxjs-async',
    loadComponent: () => import('./pages/rxjs-async-pipe').then((m) => m.RxjsAsync),
  },
  {
    path: 'signal',
    loadComponent: () => import('./pages/signal').then((m) => m.Signal),
  },
  {
    path: 'http-resource',
    loadComponent: () => import('./pages/http-resource').then((m) => m.HttpResource),
  },
];
