import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../core/models/product.model';
import { FavoriteService } from '../../core/services/favorite.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail-component',
  imports: [CommonModule],
  templateUrl: './product-detail-component.html',
  styleUrl: './product-detail-component.css'
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  loading: boolean = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute, 
    private http: HttpClient,
    private router: Router,
    private favoriteService: FavoriteService
  ) {}

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    console.log('Product ID from route param:', idParam); // Debug log
    
    if (idParam) {
      this.http.get<Product[]>(`http://localhost:3000/product`).subscribe({
        next: (products) => {
          console.log('Products received:', products); // Debug log
          // Convertir ambos a string para comparación consistente
          this.product = products.find(p => p.id.toString() === idParam) || null;
          this.loading = false;
          console.log('Selected product:', this.product); // Debug log
        },
        error: (err) => {
          console.error('Error fetching products:', err);
          this.error = 'Error al cargar el producto';
          this.loading = false;
        }
      });
    } else {
      this.error = 'ID de producto inválido';
      this.loading = false;
    }
  }

  goBack() {
    this.router.navigate(['/']);
  }

  isFavorite(): boolean {
    return this.product ? this.favoriteService.isFavorite(Number(this.product.id)) : false;
  }

  toggleFavorite() {
    if (this.product) {
      const productId = Number(this.product.id);
      if (this.isFavorite()) {
        this.favoriteService.removeFavorite(productId);
      } else {
        this.favoriteService.addFavorite(productId);
      }
    }
  }
}
