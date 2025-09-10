import { Component } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { FavoriteService } from '../../core/services/favorite.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-favorites-component',
  standalone: true,
  imports: [],
  templateUrl: './favorites-component.html',
  styleUrl: './favorites-component.css'
})
export class FavoritesComponent {
  constructor(
    private productService: ProductService,
    public favoriteService: FavoriteService
  ) {
    this.productService.fetchProducts();
  }
  favoriteProducts(): Product[] {
    const all = this.productService.products();
    const favIds = this.favoriteService.favorites();
    return all.filter(p => favIds.includes(Number(p.id)));
  }
  removeFavorite(productId: number | string) {
    this.favoriteService.removeFavorite(Number(productId));
  }
}
