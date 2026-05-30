import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemSliding,
  IonItemOptions,
  IonItemOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { CartService } from '../../core/services/cart.service';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import { PriceLabelComponent } from '../../shared/components/price-label/price-label.component';
import { QuantitySelectorComponent } from '../../shared/components/quantity-selector/quantity-selector.component';
import { ToritillosCurrencyPipe } from '../../shared/pipes/toritillos-currency.pipe';
import { trackByProductId } from '../../shared/utils/track-by.util';

addIcons({ trashOutline });

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItemSliding,
    IonItem,
    IonItemOptions,
    IonItemOption,
    IonIcon,
    IonButton,
    EmptyStateComponent,
    QuantitySelectorComponent,
    PriceLabelComponent,
    ToritillosCurrencyPipe,
  ],
  templateUrl: './cart.page.html',
  styleUrl: './cart.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartPage {
  private readonly router = inject(Router);
  readonly cartService = inject(CartService);
  readonly trackByProductId = trackByProductId;

  goToCatalog(): void {
    void this.router.navigateByUrl('/tabs/catalog');
  }

  updateQuantity(productId: number, quantity: number): void {
    void this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: number, event?: Event): void {
    event?.stopPropagation();
    void this.cartService.removeProduct(productId);
  }
}
