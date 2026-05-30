import { Injectable, inject } from '@angular/core';
import { Order } from '../models/order.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly authService = inject(AuthService);

  getSimulatedOrders(): Order[] {
    const user = this.authService.currentUser();
    const username = user?.username ?? 'guest';

    return [
      {
        id: 'ORD-2026-001',
        date: '2026-05-12',
        status: 'delivered',
        total: 999800,
        items: [
          {
            productId: 1,
            name: 'Vans Hylane Black White Gum',
            brand: 'Vans',
            image: 'https://skywear.co/cdn/shop/files/75F8748A-E4A5-492A-9BC9-8776DA42BBB9_1024x1024@2x.jpg?v=1762226601',
            price: 349900,
            quantity: 1,
          },
          {
            productId: 8,
            name: 'New Balance 9060 Sea Salt White',
            brand: 'New Balance',
            image: 'https://skywear.co/cdn/shop/files/IMG_2552_00_590x.jpg?v=1737393204',
            price: 589900,
            quantity: 1,
          },
        ],
      },
      {
        id: 'ORD-2026-002',
        date: '2026-05-20',
        status: 'shipped',
        total: 649900,
        items: [
          {
            productId: 2,
            name: 'Adidas Campus White Cloud X Bad Bunny',
            brand: 'Adidas',
            image: 'https://skywear.co/cdn/shop/files/IMG_1664_00_1024x1024@2x.jpg?v=1750961819',
            price: 649900,
            quantity: 1,
          },
        ],
      },
      {
        id: `ORD-${username.toUpperCase()}-003`,
        date: '2026-05-28',
        status: 'processing',
        total: 899900,
        items: [
          {
            productId: 18,
            name: 'Nike Dunk SB Otomo Katsuhiro Low',
            brand: 'Nike',
            image: 'https://skywear.co/cdn/shop/files/IMG_0898_590x.jpg?v=1751485861',
            price: 899900,
            quantity: 1,
          },
        ],
      },
    ];
  }
}
