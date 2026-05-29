import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <header class="navbar bg-base-100 shadow-lg">
      <div class="flex-1">
        <a routerLink="/" class="btn btn-ghost text-xl">Programación y Plataformas Web</a>
      </div>
      <div class="flex-none">
        <ul class="menu menu-horizontal px-1">
          <li><a>Alexander Vizhñay | Computación</a></li>
          <li><a href="https://github.com/TU_USUARIO/TU_REPO" target="_blank">GitHub</a></li>
        </ul>
      </div>
    </header>
  `
})
export class HeaderComponent {}
