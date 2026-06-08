import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '@core/layout/header/header.component';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <div class="flex min-h-full flex-col">
      <app-header />
      <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <router-outlet />
      </main>
      <footer class="border-t border-slate-200 bg-white py-6 text-center text-sm text-mazad-muted">
        Mazad Auction Platform
      </footer>
    </div>
  `,
})
export class MainLayoutComponent {}
