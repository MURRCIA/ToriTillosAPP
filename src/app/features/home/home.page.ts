import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowForwardOutline, flashOutline } from 'ionicons/icons';
import { PRODUCT_CATEGORIES } from '../../core/models/product.model';
import { CartService } from '../../core/services/cart.service';
import { ProductService } from '../../core/services/product.service';
import { HeroCarouselComponent, HeroSlide } from '../../shared/components/hero-carousel/hero-carousel.component';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { SkeletonCardComponent } from '../../shared/components/skeleton-card/skeleton-card.component';
import { trackById } from '../../shared/utils/track-by.util';

addIcons({ arrowForwardOutline, flashOutline });

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonIcon,
    HeroCarouselComponent,
    SectionHeaderComponent,
    ProductCardComponent,
    SkeletonCardComponent,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  readonly categories = PRODUCT_CATEGORIES;
  readonly featuredProducts = this.productService.featuredProducts;
  readonly newCollectionProducts = this.productService.newCollectionProducts;
  readonly loading = this.productService.loading;
  readonly trackById = trackById;

  readonly heroSlides: HeroSlide[] = [
    {
      id: 1,
      title: 'Adidas Campus x Bad Bunny',
      subtitle: 'Producto destacado',
      cta: 'Explorar catálogo →',
      image: 'https://skywear.co/cdn/shop/files/IMG_1664_00_1024x1024@2x.jpg?v=1750961819',
      accent: '#DC2626',
    },
    {
      id: 2,
      title: 'New Balance 9060',
      subtitle: 'Running premium',
      cta: 'Comprar ahora →',
      image: 'https://skywear.co/cdn/shop/files/IMG_2552_00_1024x1024@2x.jpg?v=1737393204',
      accent: '#FFFFFF',
    },
    {
      id: 3,
      title: 'Nike Dunk SB Otomo',
      subtitle: 'Edición urbana',
      cta: 'Explorar catálogo →',
      image: 'https://skywear.co/cdn/shop/files/IMG_0898_1024x1024@2x.jpg?v=1751485861',
      accent: '#DC2626',
    },
  ];

  ngOnInit(): void {
    void this.productService.loadProducts();
  }

  addToCart(product: Parameters<CartService['addProduct']>[0]): void {
    void this.cartService.addProduct(product);
  }
}
