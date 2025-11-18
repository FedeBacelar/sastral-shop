import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AppInitializationService } from '../services/app-initialization.service';

/**
 * Guard que verifica si la aplicación está inicializada
 * Si no está inicializada, bloquea el acceso a las rutas
 */
export const appInitializedGuard: CanActivateFn = () => {
  const appInitializationService = inject(AppInitializationService);
  const router = inject(Router);

  if (appInitializationService.isInitialized()) {
    return true;
  }

  // Si no está inicializada, redirigir a la raíz (donde se mostrará el inicializador)
  router.navigate(['/']);
  return false;
};

