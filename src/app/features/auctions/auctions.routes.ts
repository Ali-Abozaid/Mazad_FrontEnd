import { Routes } from '@angular/router';

export const AUCTIONS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/auctions-list/auctions-list.component').then((m) => m.AuctionsListComponent),
  },
];
