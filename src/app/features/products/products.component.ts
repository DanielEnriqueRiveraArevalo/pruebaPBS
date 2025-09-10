import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterOutlet],
  template: `<h2>Productos</h2><router-outlet></router-outlet>`
})
export class ProductsComponent {}
