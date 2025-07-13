import { inject } from '@angular/core';
import { PrerenderFallback, RenderMode, ServerRoute } from '@angular/ssr';
import { Products } from './services/products';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'products/:id',
    renderMode: RenderMode.Prerender,
    fallback: PrerenderFallback.Client,
    async getPrerenderParams() {
      const productsService = inject(Products);
      const ids = await productsService.getProductsForPrerender();
      console.log({ productsInPrerender: ids });
      return ids?.map((id) => ({ id })) || []; // Generates paths like: /products/1, /products/2, /products/3
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
