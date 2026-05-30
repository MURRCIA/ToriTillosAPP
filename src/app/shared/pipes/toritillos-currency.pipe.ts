import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'toritillosCurrency',
  standalone: true,
})
export class ToritillosCurrencyPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) {
      return '$ 0';
    }

    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }
}
