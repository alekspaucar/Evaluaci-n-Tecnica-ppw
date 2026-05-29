import { Component, input } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <div class="hero bg-base-200 py-10 mb-8 rounded-xl">
      <div class="hero-content text-center">
        <div>
          <h1 class="text-4xl font-bold">Listado de Registros</h1>
          @if (total() !== undefined) {
            <p class="text-xl mt-2">Total de registros: {{ total() }}</p>
          } @else {
            <p class="text-xl mt-2 text-error">ERROR EN TOTAL</p>
          }
        </div>
      </div>
    </div>
  `
})
export class HeroComponent {
  total = input<number>(); // Recibe opcional
}
