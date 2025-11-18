import { Injectable, signal } from '@angular/core';
import { AppConfigService } from './app-config.service';
import { timeout, catchError, of, TimeoutError } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AppInitializationService {
  private readonly _isInitialized = signal<boolean>(false);
  private initializationStarted = false;

  /**
   * Signal que indica si la aplicación está inicializada
   */
  readonly isInitialized = this._isInitialized.asReadonly();

  constructor(private appConfigService: AppConfigService) {
    // Iniciar la carga automáticamente cuando se crea el servicio
    this.startInitialization();
  }

  /**
   * Inicia la inicialización de forma asíncrona (no bloquea el bootstrap)
   */
  private startInitialization(): void {
    if (this.initializationStarted) return;
    this.initializationStarted = true;

    // Iniciar la carga de forma asíncrona
    setTimeout(() => {
      this.initialize();
    }, 0);
  }

  /**
   * Inicializa la aplicación cargando la configuración
   * Con timeout configurable desde environment
   */
  initialize(): Promise<void> {
    return new Promise((resolve) => {
      // Asegurar que siempre se resuelva, incluso si hay errores
      try {
        // Cargar configuración y logo en paralelo
        this.appConfigService.loadConfigAndLogo()
          .pipe(
            timeout(environment.configTimeout),
            catchError((error) => {
              // Retornar configuración por defecto
              return of(this.appConfigService.getConfig());
            })
          )
          .subscribe({
            next: (config) => {
              try {
                this.appConfigService.setConfig(config);
                this._isInitialized.set(true);
                resolve();
              } catch (err) {
                this._isInitialized.set(true);
                resolve();
              }
            },
            error: (error) => {
              // Aún así marcamos como inicializado para que la app pueda continuar
              // con valores por defecto
              this._isInitialized.set(true);
              resolve();
            }
          });
      } catch (error) {
        // En caso de error crítico, aún así inicializamos
        this._isInitialized.set(true);
        resolve();
      }
    });
  }
}

