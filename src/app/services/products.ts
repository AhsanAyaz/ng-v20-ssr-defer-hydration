import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../interfaces';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Products {
  products = httpResource<Product[]>(() => '/data/products.json');
  http = inject(HttpClient);
  async getProductsForPrerender() {
    const products = await firstValueFrom(
      this.http.get<Product[]>('/data/products.json')
    );
    return products.map((product) => product.id);
  }
}
