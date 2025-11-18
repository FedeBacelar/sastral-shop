import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, forkJoin, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IAppConfig, ICurrencyConfig } from '../models/app-config.model';

@Injectable({
  providedIn: 'root'
})
export class AppConfigService {
  private config: IAppConfig = {
    currency: environment.defaultCurrency,
    logoUrl: environment.defaultLogoUrl
  };
  private readonly _logoUrl = signal<string>(environment.defaultLogoUrl);

  /**
   * Signal reactivo con la URL del logo
   */
  readonly logoUrl = this._logoUrl.asReadonly();

  constructor(private http: HttpClient) {}

  /**
   * Carga el logo desde el endpoint
   * El endpoint retorna la URL del logo (similar a getProductImageById)
   * Si falla, usa el logo por defecto de environment
   */
  loadLogo(): Observable<string> {
    return this.http.get<string>(`${environment.apiUrl}/logo`).pipe(
      catchError((error) => {
        return of(environment.defaultLogoUrl);
      })
    );
  }

  /**
   * Carga la configuración desde el endpoint
   * Si falla, usa valores por defecto del environment
   */
  loadConfig(): Observable<IAppConfig> {
    return this.http.get<IAppConfig>(`${environment.apiUrl}/config`).pipe(
      catchError((error) => {
        return of({
          currency: environment.defaultCurrency,
          logoUrl: environment.defaultLogoUrl
        });
      })
    );
  }

  /**
   * Carga la configuración y el logo en paralelo
   * Optimiza la carga haciendo ambas requests simultáneamente
   */
  loadConfigAndLogo(): Observable<IAppConfig> {
    return forkJoin({
      config: this.loadConfig(),
      logo: this.loadLogo()
    }).pipe(
      map(({ config, logo }) => {
        // Actualizar el signal del logo
        this._logoUrl.set(logo);
        return {
          ...config,
          logoUrl: logo
        };
      }),
      catchError((error) => {
        return of({
          currency: environment.defaultCurrency,
          logoUrl: environment.defaultLogoUrl
        });
      })
    );
  }

  /**
   * Establece la configuración cargada
   */
  setConfig(config: IAppConfig): void {
    this.config = config;
    // Actualizar el signal del logo si viene en la config
    if (config.logoUrl) {
      this._logoUrl.set(config.logoUrl);
    }
  }

  /**
   * Obtiene la configuración completa
   */
  getConfig(): IAppConfig {
    return { ...this.config };
  }

  /**
   * Obtiene la configuración de moneda
   */
  getCurrencyConfig(): ICurrencyConfig {
    return { ...this.config.currency };
  }

  /**
   * Obtiene el código de moneda
   */
  getCurrencyCode(): string {
    return this.config.currency.code;
  }

  /**
   * Obtiene el símbolo de moneda
   */
  getCurrencySymbol(): string {
    return this.config.currency.symbol;
  }

  /**
   * Obtiene el locale para formateo
   */
  getLocale(): string {
    return this.config.currency.locale;
  }

  /**
   * Obtiene la URL del logo
   */
  getLogoUrl(): string {
    return this.config.logoUrl || environment.defaultLogoUrl;
  }
}

