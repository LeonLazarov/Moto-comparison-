import { Routes } from '@angular/router';
import { CatalogComponent } from './features/catalog/catalog.component';
import { DetailsComponent } from './features/details/details.component';
import { ComparisonComponent } from './features/comparison/comparison.component';
import { AddMotorcycleComponent } from './features/add-motorcycle/add-motorcycle.component';

export const routes: Routes = [
  { path: '', component: CatalogComponent },
  { path: 'motorcycles/:id', component: DetailsComponent },
  { path: 'compare', component: ComparisonComponent },
  { path: 'add', component: AddMotorcycleComponent }
];
