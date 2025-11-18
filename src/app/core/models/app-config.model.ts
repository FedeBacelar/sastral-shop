/**
 * Configuración de moneda
 */
export interface ICurrencyConfig {
  code: string; // Codigo ISO de la moneda (ej: 'ARS', 'USD', 'EUR')
  symbol: string; // Simbolo de la moneda (ej: '$', '€', '£')
  locale: string; // Locale para formateo (ej: 'es-AR', 'en-US')
}

/**
 * Configuracion de la aplicación
 */
export interface IAppConfig {
  currency: ICurrencyConfig;
  logoUrl?: string;
}

