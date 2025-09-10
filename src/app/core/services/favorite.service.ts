import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoriteService {
  private FAVORITES_KEY = 'favorites';
  favorites = signal<number[]>(this.loadFavorites());

  private loadFavorites(): number[] {
    const data = localStorage.getItem(this.FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveFavorites(favs: number[]) {
    localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(favs));
  }

  isFavorite(productId: number): boolean {
    return this.favorites().includes(productId);
  }

  addFavorite(productId: number) {
    if (!this.isFavorite(productId)) {
      const updated = [...this.favorites(), productId];
      this.favorites.set(updated);
      this.saveFavorites(updated);
    }
  }

  removeFavorite(productId: number) {
    if (this.isFavorite(productId)) {
      const updated = this.favorites().filter(id => id !== productId);
      this.favorites.set(updated);
      this.saveFavorites(updated);
    }
  }
}
