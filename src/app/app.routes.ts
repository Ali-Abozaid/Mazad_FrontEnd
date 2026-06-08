import { Routes } from '@angular/router';
import { MainLayoutComponent } from '@core/layout/main-layout/main-layout.component';
import { ROUTES } from '@shared/constants/routes.constants';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: ROUTES.HOME,
        loadChildren: () => import('./features/home/home.routes').then((m) => m.HOME_ROUTES),
      },
      {
        path: ROUTES.AUCTIONS,
        loadChildren: () => import('./features/auctions/auctions.routes').then((m) => m.AUCTIONS_ROUTES),
      },
    ],
  },
  {
    path: '**',
    redirectTo: ROUTES.HOME,
  },
];
