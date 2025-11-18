import { AppInitializationService } from '../services/app-initialization.service';

/**
 * Factory function para APP_INITIALIZER
 * Se ejecuta antes de que la aplicación inicie
 */
export function appInitializerFactory(
  appInitializationService: AppInitializationService
): () => Promise<void> {
  return () => appInitializationService.initialize();
}

