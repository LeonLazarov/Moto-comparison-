import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MotorcycleService } from '../../core/services/motorcycle.service';
import { Motorcycle } from '../../core/models/motorcycle';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <h2>Add New Motorcycle</h2>

      <form (ngSubmit)="save()" #form="ngForm" class="form">

        <fieldset>
          <legend>Basic Information</legend>

          <label>
            Brand
            <input [(ngModel)]="bike.brand" name="brand" placeholder="Yamaha" required />
          </label>

          <label>
            Model
            <input [(ngModel)]="bike.model" name="model" placeholder="YZF-R1" required />
          </label>

          <label>
            Type
            <select [(ngModel)]="bike.type" name="type" required>
              <option value="">Select type</option>
              <option>Sport</option>
              <option>Naked</option>
              <option>Adventure</option>
              <option>Cruiser</option>
            </select>
          </label>
        </fieldset>

        <fieldset>
          <legend>Engine & Performance</legend>

          <label>
            Engine Capacity (cc)
            <input type="number" [(ngModel)]="bike.engineCC" name="engineCC" placeholder="998" required />
          </label>

          <label>
            Horsepower (hp)
            <input type="number" [(ngModel)]="bike.horsepower" name="horsepower" placeholder="200" required />
          </label>

          <label>
            Top Speed (km/h)
            <input type="number" [(ngModel)]="bike.topSpeed" name="topSpeed" placeholder="299" required />
          </label>
        </fieldset>

        <fieldset>
          <legend>Price & Image</legend>

          <label>
            Price (€)
            <input type="number" [(ngModel)]="bike.price" name="price" placeholder="21000" required />
          </label>

          <label>
            Image URL
            <input
              [(ngModel)]="bike.imageUrl"
              name="imageUrl"
              placeholder="assets/images/bikes/yamaha-r1.jpg"
              required
            />
            <small>Image must exist in <code>assets/images/bikes</code></small>
          </label>
        </fieldset>

        <button type="submit" [disabled]="form.invalid">
          Add Motorcycle
        </button>
      </form>
    </div>
  `,
  styles: [`
    .page {
      max-width: 700px;
      margin: auto;
      padding: 1rem;
    }

    h2 {
      margin-bottom: 1rem;
      text-align: center;
    }

    .form {
      display: grid;
      gap: 1.25rem;
    }

    fieldset {
      border: 1px solid #ccc;
      padding: 1rem;
      border-radius: 8px;
    }

    legend {
      font-weight: bold;
      padding: 0 .5rem;
    }

    label {
      display: flex;
      flex-direction: column;
      gap: .25rem;
      margin-bottom: .75rem;
    }

    input, select {
      padding: .6rem;
      border-radius: 4px;
      border: 1px solid #999;
      font-size: 1rem;
    }

    small {
      font-size: .75rem;
      color: #666;
    }

    button {
      padding: .75rem;
      font-size: 1rem;
      font-weight: bold;
      cursor: pointer;
    }

    button:disabled {
      opacity: .6;
      cursor: not-allowed;
    }
  `]
})
export class AddMotorcycleComponent {

  bike: Motorcycle = {
    id: 0,
    brand: '',
    model: '',
    type: '',
    engineCC: 0,
    horsepower: 0,
    topSpeed: 0,
    price: 0,
    imageUrl: '',
    extras: []
  };

  constructor(private service: MotorcycleService) {}

  save(): void {
    this.bike.id = Date.now();
    this.service.add(this.bike).subscribe(() => {
      alert('Motorcycle added successfully!');
      this.resetForm();
    });
  }

  resetForm(): void {
    this.bike = {
      id: 0,
      brand: '',
      model: '',
      type: '',
      engineCC: 0,
      horsepower: 0,
      topSpeed: 0,
      price: 0,
      imageUrl: '',
      extras: []
    };
  }
}
