import { Component } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { FavoriteService } from '../../core/services/favorite.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products-component',
  standalone: true,
  imports: [],
  templateUrl: './products-component.html',
  styleUrl: './products-component.css'
})
export class ProductsComponent {
  constructor(
    private productService: ProductService,
    public favoriteService: FavoriteService,
    private router: Router
  ) {
    this.productService.fetchProducts();
  }
  goToDetail(productId: number) {
    this.router.navigate([`/product/${productId}`]);
  }
  get products() {
    return this.productService.products;
  }
  isFavorite(productId: number): boolean {
    return this.favoriteService.isFavorite(productId);
  }
  toggleFavorite(productId: number) {
    if (this.isFavorite(productId)) {
      this.favoriteService.removeFavorite(productId);
    } else {
      this.favoriteService.addFavorite(productId);
    }
  }
}
