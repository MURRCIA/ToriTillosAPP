import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline, checkmarkCircleOutline } from 'ionicons/icons';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PriceLabelComponent } from '../../shared/components/price-label/price-label.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { QuantitySelectorComponent } from '../../shared/components/quantity-selector/quantity-selector.component';
import { trackById } from '../../shared/utils/track-by.util';

addIcons({ cartOutline, checkmarkCircleOutline });

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon,
    PriceLabelComponent,
    QuantitySelectorComponent,
    ProductCardComponent,
    EmptyStateComponent,
  ],
  templateUrl: './product-detail.page.html',
  styleUrl: './product-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetailPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  readonly quantity = signal(1);
  readonly activeImageIndex = signal(0);
  readonly trackById = trackById;

  readonly product = computed(() => {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.productService.getById(id);
  });

  readonly relatedProducts = computed(() => {
    const product = this.product();
    return product ? this.productService.getRelatedProducts(product) : [];
  });

  ngOnInit(): void {
    void this.productService.loadProducts();
  }

  selectImage(index: number): void {
    this.activeImageIndex.set(index);
  }

  updateQuantity(qty: number): void {
    this.quantity.set(qty);
  }

  addToCart(): void {
    const product = this.product();
    if (product) {
      void this.cartService.addProduct(product, this.quantity());
    }
  }

  addRelatedToCart(product: Parameters<CartService['addProduct']>[0]): void {
    void this.cartService.addProduct(product);
  }

  goToCatalog(): void {
    void this.router.navigateByUrl('/tabs/catalog');
  }
}
