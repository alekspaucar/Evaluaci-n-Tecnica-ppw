import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { ItemCacheService } from '../../services/item-cache.service';
import { HeroComponent } from '../../components/hero/hero';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink, HeroComponent],
  template: `
    <app-hero [total]="totalParam()" />
    <div class="p-8">
      @if (item()) {
        <div class="card bg-base-100 shadow-xl p-6">
          <h2 class="text-2xl font-bold">{{ item().title }}</h2>
          <p class="mt-4">{{ item().body }}</p>
          <a routerLink="/" class="btn btn-outline mt-6">Regresar a Home</a>
        </div>
      }
    </div>
  `
})
export class DetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(ApiService);
  private cache = inject(ItemCacheService);

  item = signal<any>(null);
  totalParam = signal<number>(0);

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.totalParam.set(Number(this.route.snapshot.queryParamMap.get('total')));

    // Lógica de Caché: Buscar en local, si no, buscar en API
    const cachedItem = this.cache.getById(id);
    if (cachedItem) {
      this.item.set(cachedItem);
    } else {
      this.api.getItemById(id).subscribe(data => {
        this.item.set(data);
        this.cache.guardar(data); // Guardar para la próxima
      });
    }
  }
}
