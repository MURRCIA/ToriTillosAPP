import { Injectable, computed, inject, signal } from '@angular/core';
import { CartItem, CartSummary } from '../models/cart.model';
import { Product } from '../models/product.model';
import { StorageService } from './storage.service';
import { ToastService } from './toast.service';

const CART_KEY = 'toritillos_cart';
const SHIPPING_COST = 25000;

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly storage = inject(StorageService);
  private readonly toast = inject(ToastService);

  private readonly itemsSignal = signal<CartItem[]>([]);

  readonly items = this.itemsSignal.asReadonly();

  readonly itemCount = computed(() =>
    this.itemsSignal().reduce((total, item) => total + item.quantity, 0),
  );

  readonly summary = computed<CartSummary>(() => {
    const subtotal = this.itemsSignal().reduce(
      (total, item) => total + item.product.price * item.quantity,
      0,
    );
    const shipping = subtotal > 0 ? SHIPPING_COST : 0;

    return {
      subtotal,
      shipping,
      total: subtotal + shipping,
      itemCount: this.itemCount(),
    };
  });

  async init(): Promise<void> {
    const saved = await this.storage.get<CartItem[]>(CART_KEY);
    this.itemsSignal.set(saved ?? []);
  }

  async addProduct(product: Product, quantity = 1): Promise<void> {
    const current = [...this.itemsSignal()];
    const existingIndex = current.findIndex((item) => item.product.id === product.id);

    if (existingIndex >= 0) {
      const updatedQuantity = current[existingIndex].quantity + quantity;
      if (updatedQuantity > product.stock) {
        await this.toast.warning('No hay suficiente stock disponible.');
        return;
      }
      current[existingIndex] = { ...current[existingIndex], quantity: updatedQuantity };
    } else {
      current.push({ product, quantity });
    }

    await this.persist(current);
    await this.toast.success(`${product.name} agregado al carrito.`);
  }

  async updateQuantity(productId: number, quantity: number): Promise<void> {
    if (quantity <= 0) {
      await this.removeProduct(productId);
      return;
    }

    const current = this.itemsSignal().map((item) => {
      if (item.product.id !== productId) {
        return item;
      }

      if (quantity > item.product.stock) {
        void this.toast.warning('Cantidad superior al stock disponible.');
        return item;
      }

      return { ...item, quantity };
    });

    await this.persist(current);
  }

  async removeProduct(productId: number): Promise<void> {
    const current = this.itemsSignal().filter((item) => item.product.id !== productId);
    await this.persist(current);
    await this.toast.warning('Producto eliminado del carrito.');
  }

  async clearCart(): Promise<void> {
    await this.persist([]);
  }

  private async persist(items: CartItem[]): Promise<void> {
    this.itemsSignal.set(items);
    await this.storage.set(CART_KEY, items);
  }
}
