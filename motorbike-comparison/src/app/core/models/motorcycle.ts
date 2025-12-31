export interface Motorcycle {
  id: number;
  brand: string;
  model: string;
  type: string;
  engineCC: number;
  horsepower: number;
  topSpeed: number;
  price: number;
  imageUrl: string;   // ✅ SIMPLE & CLEAR
  extras: string[];
}
