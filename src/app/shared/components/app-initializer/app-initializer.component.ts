import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { AppConfigService } from '../../../core/services/app-config.service';

@Component({
  selector: 'app-initializer',
  standalone: true,
  templateUrl: './app-initializer.component.html',
  styleUrls: ['./app-initializer.component.scss']
})
export class AppInitializerComponent implements OnInit, OnDestroy {
  private appConfigService = inject(AppConfigService);

  messages: string[] = [
    'Cargando configuración de la aplicación...',
    'Preparando aplicación...',
    'Inicializando servicios...',
    'Casi listo...'
  ];

  currentMessage: string = this.messages[0];
  // Usar el signal reactivo del logo para que se actualice automáticamente
  readonly logoUrl = this.appConfigService.logoUrl;
  private messageInterval: any;

  ngOnInit(): void {
    let messageIndex = 0;
    this.messageInterval = setInterval(() => {
      messageIndex = (messageIndex + 1) % this.messages.length;
      this.currentMessage = this.messages[messageIndex];
    }, 2000); // Cambia el mensaje cada 2 segundos
  }

  onLogoError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'assets/images/logo/sastral-commerce.png';
  }

  ngOnDestroy(): void {
    if (this.messageInterval) {
      clearInterval(this.messageInterval);
    }
  }
}

