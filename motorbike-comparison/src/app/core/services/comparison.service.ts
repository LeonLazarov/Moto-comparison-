import { Injectable } from '@angular/core';
import { Motorcycle } from '../models/motorcycle';

const KEY = 'comparison';

@Injectable({ providedIn: 'root' })
export class ComparisonService {

  private selected: Motorcycle[] =
    JSON.parse(localStorage.getItem(KEY) || '[]');

  getAll(): Motorcycle[] {
    return this.selected;
  }

  toggle(moto: Motorcycle): void {
    const exists = this.selected.find(m => m.id === moto.id);

    if (exists) {
      this.selected = this.selected.filter(m => m.id !== moto.id);
    } else if (this.selected.length < 3) {
      this.selected.push(moto);
    }

    this.save();
  }

  /** ✅ ADD THIS */
  remove(id: number): void {
    this.selected = this.selected.filter(m => m.id !== id);
    this.save();
  }

  clear(): void {
    this.selected = [];
    localStorage.removeItem(KEY);
  }

  private save(): void {
    localStorage.setItem(KEY, JSON.stringify(this.selected));
  }
}
