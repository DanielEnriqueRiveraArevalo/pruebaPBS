import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:3000/product';
  products = signal<Product[]>([]);

  constructor(private http: HttpClient) {}

  fetchProducts() {
    this.http.get<Product[]>(this.apiUrl).subscribe(data => this.products.set(data));
  }

  getFeatured(count: number = 4): Product[] {
    return this.products().slice(0, count);
  }

    updateProduct(product: Product) {
      return this.http.put(`${this.apiUrl}/${product.id}`, product);
    }

    deleteProduct(productId: number | string) {
      return this.http.delete(`${this.apiUrl}/${productId}`);
    }
}
