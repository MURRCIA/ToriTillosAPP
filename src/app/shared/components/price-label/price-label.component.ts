import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ToritillosCurrencyPipe } from '../../pipes/toritillos-currency.pipe';

@Component({
  selector: 'app-price-label',
  standalone: true,
  imports: [ToritillosCurrencyPipe],
  template: `
    <span class="price-label" [class.large]="size() === 'large'">
      {{ value() | toritillosCurrency }}
    </span>
  `,
  styles: `
    .price-label {
      color: #fff;
      font-weight: 700;
      font-size: 16px;
    }
    .price-label.large {
      font-size: 28px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PriceLabelComponent {
  readonly value = input.required<number>();
  readonly size = input<'normal' | 'large'>('normal');
}
