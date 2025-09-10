import { Routes } from '@angular/router';
import { ProductsComponent } from './features/products-component/products-component';
import { ProductDetailComponent } from './features/product-detail-component/product-detail-component';
import { FavoritesComponent } from './features/favorites-component/favorites-component';


export const routes: Routes = [
	{ path: '', component: ProductsComponent }, // landing
	{ path: 'favoritos', component: FavoritesComponent },
	{ path: 'product/:id', component: ProductDetailComponent },
];

