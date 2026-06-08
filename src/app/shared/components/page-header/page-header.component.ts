import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  imports: [],
  template: `
    <div class="mb-8">
      <h1 class="text-3xl font-bold tracking-tight text-slate-900">{{ title() }}</h1>
      @if (subtitle()) {
        <p class="mt-2 text-base text-mazad-muted">{{ subtitle() }}</p>
      }
    </div>
  `,
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}
