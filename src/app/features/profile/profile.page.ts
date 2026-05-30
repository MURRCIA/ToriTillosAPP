import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  IonAvatar,
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logOutOutline, receiptOutline } from 'ionicons/icons';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { ToritillosCurrencyPipe } from '../../shared/pipes/toritillos-currency.pipe';

addIcons({ logOutOutline, receiptOutline });

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonAvatar,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    IonButton,
    ToritillosCurrencyPipe,
  ],
  templateUrl: './profile.page.html',
  styleUrl: './profile.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePage {
  private readonly authService = inject(AuthService);
  private readonly orderService = inject(OrderService);

  readonly user = this.authService.currentUser;
  readonly orders = this.orderService.getSimulatedOrders();

  logout(): void {
    void this.authService.logout();
  }

  statusLabel(status: string): string {
    const labels: Record<string, string> = {
      delivered: 'Entregado',
      processing: 'Procesando',
      shipped: 'Enviado',
      cancelled: 'Cancelado',
    };
    return labels[status] ?? status;
  }
}
