import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { chevronBackOutline, chevronForwardOutline } from 'ionicons/icons';

addIcons({ chevronBackOutline, chevronForwardOutline });

export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  accent: string;
}

@Component({
  selector: 'app-hero-carousel',
  standalone: true,
  imports: [IonIcon],
  templateUrl: './hero-carousel.component.html',
  styleUrl: './hero-carousel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroCarouselComponent {
  readonly slides = input.required<HeroSlide[]>();
  readonly activeIndex = signal(0);

  next(): void {
    const total = this.slides().length;
    this.activeIndex.update((index) => (index + 1) % total);
  }

  prev(): void {
    const total = this.slides().length;
    this.activeIndex.update((index) => (index - 1 + total) % total);
  }

  goTo(index: number): void {
    this.activeIndex.set(index);
  }
}
