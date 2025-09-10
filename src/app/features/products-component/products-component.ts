import { Component } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { FavoriteService } from '../../core/services/favorite.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products-component',
  standalone: true,
    imports: [CommonModule, FormsModule],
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
  goToDetail(productId: number | string) {
    this.router.navigate([`/product/${productId}`]);
  }
  get products() {
    return this.productService.products;
  }
  isFavorite(productId: number | string): boolean {
    return this.favoriteService.isFavorite(Number(productId));
  }
  toggleFavorite(productId: number | string) {
    const id = Number(productId);
    if (this.isFavorite(id)) {
      this.favoriteService.removeFavorite(id);
    } else {
      this.favoriteService.addFavorite(id);
    }
  }

  editingProduct: Product | null = null;

  startEdit(product: Product) {
    // Clonamos el producto para edición
    this.editingProduct = { ...product };
  }

  cancelEdit() {
    this.editingProduct = null;
  }

  saveEdit() {
    if (this.editingProduct) {
      this.productService.updateProduct(this.editingProduct).subscribe(() => {
        this.productService.fetchProducts();
        this.editingProduct = null;
      });
    }
  }

  deleteProduct(productId: number | string) {
    if (confirm('¿Seguro que deseas eliminar este producto?')) {
      this.productService.deleteProduct(productId).subscribe(() => {
        this.productService.fetchProducts();
      });
    }
  }
}
