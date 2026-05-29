import { Component, OnInit, signal, inject } from '@angular/core';
import { ApiService } from '../../services/api.service';

import { FooterComponent } from '../../components/footer/footer.component';
import { CardComponent } from '../../components/header/card/card.component';
import { HeroComponent } from '../../components/hero/hero';
import { HeaderComponent } from '../../components/header/header';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CardComponent, HeaderComponent, HeroComponent, FooterComponent],
  template: `
    <app-header />

    <main class="container mx-auto px-4 min-h-screen">
      <app-hero [total]="items().length" />

      @if (loading()) {
        <div class="flex justify-center items-center h-64">
          <span class="loading loading-spinner loading-lg text-primary"></span>
        </div>
      } @else {
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-8">
          @for (item of items(); track item.id) {
            <app-card [item]="item" [total]="items().length" />
          }
        </div>
      }
    </main>

    <app-footer />
  `
})
export class HomeComponent implements OnInit {
  private api = inject(ApiService);

  // Signals para manejar el estado reactivo
  items = signal<Item[]>([]);
  loading = signal<boolean>(true);

  ngOnInit() {
    // Retardo simulado de 2 segundos como exige la rúbrica
    setTimeout(() => {
      this.api.getItems().subscribe({
        next: (data) => {
          this.items.set(data);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Error al cargar datos', err);
          this.loading.set(false);
        }
      });
    }, 2000);
  }
}
