import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Motorcycle } from '../../../core/models/motorcycle';
import { ComparisonService } from '../../../core/services/comparison.service';

@Component({
  selector: 'app-motorcycle-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="card">
      <img
        class="bike-image"
        [src]="motorcycle.imageUrl"
        alt="{{ motorcycle.brand }} {{ motorcycle.model }}"
        loading="lazy"
        (error)="onImageError($event)"
      />

      <h3>{{ motorcycle.brand }} {{ motorcycle.model }}</h3>
      <p>{{ motorcycle.engineCC }}cc • {{ motorcycle.type }}</p>
      <strong>€{{ motorcycle.price }}</strong>

      <div class="actions">
        <a [routerLink]="['/motorcycles', motorcycle.id]">Details</a>
        <button (click)="toggleCompare()">Compare</button>
      </div>
    </div>
  `,
  styles: [`
  <header class="nav">
  <div class="brand">🏍 MotoCompare</div>

  <nav>
    <a routerLink="/" routerLinkActive="active">Catalog</a>
    <a routerLink="/compare" routerLinkActive="active">Compare</a>
    <a routerLink="/add" routerLinkActive="active">Add</a>
  </nav>
</header>

<main class="container">
  <router-outlet></router-outlet>
</main>

}

`]

})
export class MotorcycleCardComponent {
  @Input() motorcycle!: Motorcycle;

  constructor(private comparisonService: ComparisonService) {}

  toggleCompare(): void {
    this.comparisonService.toggle(this.motorcycle);
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'https://via.placeholder.com/400x250?text=No+Image';
  }
}
