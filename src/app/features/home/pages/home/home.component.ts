import { Component } from '@angular/core';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';

@Component({
  selector: 'app-home',
  imports: [PageHeaderComponent],
  template: `
    <app-page-header
      title="Welcome to Mazad"
      subtitle="Your auction platform is ready. Start building features in the features/ folder."
    />

    <div class="grid gap-6 md:grid-cols-3">
      <article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Core</h2>
        <p class="mt-2 text-sm text-mazad-muted">
          Services, guards, interceptors, and layout live in <code class="text-mazad-primary">app/core</code>.
        </p>
      </article>

      <article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Shared</h2>
        <p class="mt-2 text-sm text-mazad-muted">
          Reusable UI and constants live in <code class="text-mazad-primary">app/shared</code>.
        </p>
      </article>

      <article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-lg font-semibold text-slate-900">Features</h2>
        <p class="mt-2 text-sm text-mazad-muted">
          Business modules like auctions and auth go in <code class="text-mazad-primary">app/features</code>.
        </p>
      </article>
    </div>
  `,
})
export class HomeComponent {}
