import { Component, computed, inject, input, signal } from '@angular/core';
import { Products } from '../services/products';
import { LoadingIndicator } from '../components/loading-indicator/loading-indicator';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../interfaces';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [LoadingIndicator],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  productsService = inject(Products);
  route = inject(ActivatedRoute);
  product = computed(() => {
    const id = this.route.snapshot.paramMap.get('id') || '';
    const products = this.productsService.products.value() || [];
    return products.find((prod) => prod.id === id) || null;
  });
}
