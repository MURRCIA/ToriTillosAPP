import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Product, ProductCategory } from '../models/product.model';
import { StorageService } from './storage.service';

const PRODUCTS_CACHE_KEY = 'toritillos_products_cache_v2';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly storage = inject(StorageService);

  private readonly productsSignal = signal<Product[]>([]);
  private readonly loadingSignal = signal(false);

  readonly products = this.productsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();

  readonly featuredProducts = computed(() =>
    this.productsSignal().filter((product) => product.featured),
  );

  readonly newCollectionProducts = computed(() =>
    this.productsSignal().filter((product) => product.newCollection),
  );

  async loadProducts(): Promise<void> {
    if (this.productsSignal().length > 0) {
      return;
    }

    this.loadingSignal.set(true);
    try {
      const cached = await this.storage.get<Product[]>(PRODUCTS_CACHE_KEY);
      if (cached?.length) {
        this.productsSignal.set(cached);
        return;
      }

      const products = await firstValueFrom(
        this.http.get<Product[]>('/assets/data/products.json'),
      );
      this.productsSignal.set(products);
      await this.storage.set(PRODUCTS_CACHE_KEY, products);
    } finally {
      this.loadingSignal.set(false);
    }
  }

  getById(id: number): Product | undefined {
    return this.productsSignal().find((product) => product.id === id);
  }

  search(query: string, category: ProductCategory | 'all'): Product[] {
    const normalizedQuery = query.trim().toLowerCase();

    return this.productsSignal().filter((product) => {
      const matchesCategory = category === 'all' || product.category === category;
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.brand.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }

  getRelatedProducts(product: Product, limit = 4): Product[] {
    return this.productsSignal()
      .filter((item) => item.category === product.category && item.id !== product.id)
      .slice(0, limit);
  }

  getByCategory(category: ProductCategory): Product[] {
    return this.productsSignal().filter((product) => product.category === category);
  }
}
