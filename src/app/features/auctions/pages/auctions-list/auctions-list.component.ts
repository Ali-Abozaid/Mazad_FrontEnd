import { Component } from '@angular/core';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';

@Component({
  selector: 'app-auctions-list',
  imports: [PageHeaderComponent],
  template: `
    <app-page-header
      title="Auctions"
      subtitle="Auction listings will be implemented here."
    />

    <div class="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
      <p class="text-mazad-muted">No auctions yet. Connect this page to the Mazad API.</p>
    </div>
  `,
})
export class AuctionsListComponent {}
