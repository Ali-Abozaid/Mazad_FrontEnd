import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ROUTES } from '@shared/constants/routes.constants';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a routerLink="/" class="text-xl font-bold text-mazad-primary">Mazad</a>

        <nav class="flex items-center gap-6 text-sm font-medium">
          <a
            routerLink="/"
            routerLinkActive="text-mazad-primary"
            [routerLinkActiveOptions]="{ exact: true }"
            class="text-slate-600 transition hover:text-mazad-primary"
          >
            Home
          </a>
          <a
            [routerLink]="['/', ROUTES.AUCTIONS]"
            routerLinkActive="text-mazad-primary"
            class="text-slate-600 transition hover:text-mazad-primary"
          >
            Auctions
          </a>
        </nav>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  protected readonly ROUTES = ROUTES;
}
