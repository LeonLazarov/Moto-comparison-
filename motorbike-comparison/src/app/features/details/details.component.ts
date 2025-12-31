import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MotorcycleService } from '../../core/services/motorcycle.service';
import { Motorcycle } from '../../core/models/motorcycle';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container *ngIf="bike; else loading">

      <div class="details">
        <img
          [src]="bike.imageUrl"
          alt="{{ bike.brand }} {{ bike.model }}"
          (error)="onImageError($event)"
        />

        <h2>{{ bike.brand }} {{ bike.model }}</h2>

        <ul>
          <li><strong>Type:</strong> {{ bike.type }}</li>
          <li><strong>Engine:</strong> {{ bike.engineCC }} cc</li>
          <li><strong>Horsepower:</strong> {{ bike.horsepower }} hp</li>
          <li><strong>Top Speed:</strong> {{ bike.topSpeed }} km/h</li>
          <li><strong>Price:</strong> €{{ bike.price }}</li>
        </ul>
      </div>

    </ng-container>

    <ng-template #loading>
      <p>Loading motorcycle details...</p>
    </ng-template>
  `,
  styles: [`
    .details {
      max-width: 900px;
      margin: auto;
    }

    img {
      width: 100%;
      height: 350px;
      object-fit: cover;
      border-radius: 12px;
      margin-bottom: 1rem;
    }

    ul {
      list-style: none;
      padding: 0;
    }

    li {
      margin-bottom: .5rem;
    }
  `]
})
export class DetailsComponent implements OnInit {

  bike: Motorcycle | null = null;

  constructor(
    private route: ActivatedRoute,
    private service: MotorcycleService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (!idParam) {
      return;
    }

    const id = Number(idParam);

    this.service.getById(id).subscribe(bike => {
      this.bike = bike;
    });
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src =
      'https://via.placeholder.com/800x350?text=No+Image';
  }
}
