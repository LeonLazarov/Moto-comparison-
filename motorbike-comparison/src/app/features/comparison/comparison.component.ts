import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComparisonService } from '../../core/services/comparison.service';
import { Motorcycle } from '../../core/models/motorcycle';

@Component({
  standalone: true,
  imports: [CommonModule],
  template: `
    <table *ngIf="items.length">
      <tr>
        <th>Spec</th>
        <th *ngFor="let m of items">{{ m.model }}</th>
      </tr>

      <tr *ngFor="let s of specs">
        <td>{{ s }}</td>
        <td *ngFor="let m of items" [class.diff]="isDifferent(s)">
          {{ m[s] }}
        </td>
      </tr>
    </table>
  `,
  styles: [`
    table { width: 100%; border-collapse: collapse; }
    td, th { border: 1px solid #444; padding: .5rem; }
    .diff { background: #222; color: #ff5252; }
  `]
})
export class ComparisonComponent implements OnInit {
  items: Motorcycle[] = [];

  specs: (keyof Motorcycle)[] = [
    'engineCC',
    'horsepower',
    'topSpeed',
    'price'
  ];

  constructor(private comparisonService: ComparisonService) {}

  ngOnInit(): void {
    this.items = this.comparisonService.getAll();
  }

  isDifferent(spec: keyof Motorcycle): boolean {
    return new Set(this.items.map(m => m[spec])).size > 1;
  }
}
