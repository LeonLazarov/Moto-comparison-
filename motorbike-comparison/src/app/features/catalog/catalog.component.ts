import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MotorcycleService } from '../../core/services/motorcycle.service';
import { MotorcycleCardComponent } from '../../shared/components/motorcycle-card/motorcycle-card.component';
import { Motorcycle } from '../../core/models/motorcycle';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, MotorcycleCardComponent],
  template: `
    <div class="catalog">

      <input
        [(ngModel)]="search"
        placeholder="Search by brand or model..."
      />

      <div class="grid">
        <app-motorcycle-card
          *ngFor="let m of filtered()"
          [motorcycle]="m">
        </app-motorcycle-card>
      </div>

      <p *ngIf="filtered().length === 0" class="empty">
        No motorcycles found.
      </p>

    </div>
  `,
  styles: [`
    .catalog {
      display: block;
    }

    input {
      width: 100%;
      padding: .9rem;
      margin-bottom: 2.5rem; /* more space below search */
      border-radius: 10px;
      font-size: 1rem;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 3rem; /* 👈 MUCH MORE SPACE BETWEEN CARDS */
    }

    .empty {
      margin-top: 2rem;
      text-align: center;
      color: #aaa;
    }
  `]
})
export class CatalogComponent implements OnInit {

  motorcycles: Motorcycle[] = [];
  search = '';

  constructor(private service: MotorcycleService) {}

  ngOnInit(): void {
    this.service.getAll().subscribe(data => {
      this.motorcycles = data;
    });
  }

  filtered(): Motorcycle[] {
    return this.motorcycles.filter(m =>
      `${m.brand} ${m.model}`
        .toLowerCase()
        .includes(this.search.toLowerCase())
    );
  }
}
