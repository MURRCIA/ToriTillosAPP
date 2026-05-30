import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { filterOutline } from 'ionicons/icons';
import { ProductCategory, PRODUCT_CATEGORIES } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SkeletonCardComponent } from '../../shared/components/skeleton-card/skeleton-card.component';
import { trackById } from '../../shared/utils/track-by.util';

addIcons({ filterOutline });

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonChip,
    IonIcon,
    ProductCardComponent,
    SkeletonCardComponent,
    EmptyStateComponent,
  ],
  templateUrl: './catalog.page.html',
  styleUrl: './catalog.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogPage implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly route = inject(ActivatedRoute);

  readonly categories = [{ id: 'all' as const, label: 'Todos' }, ...PRODUCT_CATEGORIES.map((c) => ({ id: c.id, label: c.label }))];
  readonly searchQuery = signal('');
  readonly selectedCategory = signal<ProductCategory | 'all'>('all');
  readonly loading = this.productService.loading;
  readonly trackById = trackById;

  readonly filteredProducts = computed(() =>
    this.productService.search(this.searchQuery(), this.selectedCategory()),
  );

  ngOnInit(): void {
    void this.productService.loadProducts();

    const category = this.route.snapshot.queryParamMap.get('category') as ProductCategory | null;
    if (category) {
      this.selectedCategory.set(category);
    }
  }

  onSearch(event: CustomEvent): void {
    this.searchQuery.set((event.detail as { value?: string }).value ?? '');
  }

  selectCategory(category: ProductCategory | 'all'): void {
    this.selectedCategory.set(category);
  }

  addToCart(product: Parameters<CartService['addProduct']>[0]): void {
    void this.cartService.addProduct(product);
  }
}
