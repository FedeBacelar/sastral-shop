import { Pipe, PipeTransform, inject } from '@angular/core';
import { AppConfigService } from '../../core/services/app-config.service';

/**
 * Pipe para formatear precios en formato de moneda
 * Utiliza Intl.NumberFormat con configuración centralizada
 * 
 * @example
 * {{ 12345.67 | price }} // "$12.345,67" (según configuración)
 * {{ product.price | price }} // "$1.234"
 */
@Pipe({
  name: 'price',
  standalone: true
})
export class PricePipe implements PipeTransform {
  private appConfig = inject(AppConfigService);

  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || isNaN(value)) {
      const currencyConfig = this.appConfig.getCurrencyConfig();
      return `${currencyConfig.symbol}0`;
    }

    const currencyConfig = this.appConfig.getCurrencyConfig();
    
    try {
      const formatter = new Intl.NumberFormat(currencyConfig.locale, {
        style: 'currency',
        currency: currencyConfig.code,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
      });
      
      return formatter.format(value);
    } catch (error) {
      // Fallback si hay error con el formateo
      return `${currencyConfig.symbol}${value.toLocaleString(currencyConfig.locale, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
      })}`;
    }
  }
}

