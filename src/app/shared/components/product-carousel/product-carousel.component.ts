import { Component, Input, OnInit, OnDestroy, HostListener, OnChanges, SimpleChanges, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent, ProductCardSize } from '../product-card/product-card.component';

@Component({
  selector: 'app-product-carousel',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-carousel.component.html',
  styleUrls: ['./product-carousel.component.scss']
})
export class ProductCarouselComponent implements OnInit, OnDestroy, OnChanges, AfterViewInit {
  @Input({ required: true }) productIds!: number[];
  @Input() size: ProductCardSize = 'medium';

  @ViewChild('carouselWrapper', { static: false }) carouselWrapper!: ElementRef<HTMLElement>;
  @ViewChild('carouselTrack', { static: false }) carouselTrack!: ElementRef<HTMLElement>;

  currentIndex = 0; // Se inicializará en setupExtendedIds
  autoScrollInterval: ReturnType<typeof setInterval> | null = null;
  isPaused = false;
  isTransitioning = true; // Controla si hay transición
  userHasInteracted = false; // Rastrea si el usuario ha interactuado con el carrusel
  // Ancho del product-card medium: 240px (200px en móvil)
  cardWidth = 240;
  gap = 16; // Espacio entre cards en px (equivalente a var(--spacing-md))
  wrapperWidth = 0; // Ancho del contenedor visible
  offset = 0; // Offset para centrar los productos
  allProductsFit = false; // Indica si todos los productos caben en pantalla

  // Variables para swipe/touch
  touchStartX = 0;
  touchEndX = 0;
  isDragging = false;
  dragOffset = 0;

  // Array extendido con duplicados al inicio y final
  extendedProductIds: number[] = [];

  ngOnInit(): void {
    this.updateCardWidth();
    this.setupExtendedIds();
  }

  updateCardWidth(): void {
    const isMobile = window.innerWidth <= 576;

    // Anchos según el tamaño y dispositivo
    if (isMobile) {
      switch (this.size) {
        case 'small':
          this.cardWidth = 150;
          break;
        case 'medium':
          this.cardWidth = 200;
          break;
        case 'large':
          this.cardWidth = 260;
          break;
      }
      this.gap = 8; // var(--spacing-sm) en móvil
    } else {
      switch (this.size) {
        case 'small':
          this.cardWidth = 180;
          break;
        case 'medium':
          this.cardWidth = 240;
          break;
        case 'large':
          this.cardWidth = 320;
          break;
      }
      this.gap = 16; // var(--spacing-md) en desktop
    }
  }

  ngAfterViewInit(): void {
    // Calcular el ancho del contenedor y centrar después de que la vista esté inicializada
    // Usar un pequeño delay para asegurar que el DOM esté completamente renderizado
    setTimeout(() => {
      this.calculateCentering();
      this.setupExtendedIds(); // Reconfigurar después de calcular si caben todos
      this.startAutoScroll();
    }, 50);
  }

  calculateCentering(): void {
    if (!this.carouselWrapper) return;

    // Obtener el ancho del contenedor visible
    this.wrapperWidth = this.carouselWrapper.nativeElement.clientWidth;

    if (this.wrapperWidth === 0) {
      // Si aún no tiene ancho, intentar de nuevo después de un breve delay
      setTimeout(() => this.calculateCentering(), 100);
      return;
    }

    // Calcular cuántos productos completos caben
    const cardWidthWithGap = this.cardWidth + this.gap;
    const visibleCards = Math.floor(this.wrapperWidth / cardWidthWithGap);

    // Si no cabe ningún producto completo, usar el ancho completo
    if (visibleCards === 0) {
      this.offset = 0;
      this.allProductsFit = false;
      return;
    }

    // Verificar si todos los productos caben en pantalla
    const previousAllProductsFit = this.allProductsFit;
    this.allProductsFit = this.productIds.length <= visibleCards;

    // Si ahora todos los productos caben, detener el auto-scroll
    if (this.allProductsFit && !previousAllProductsFit) {
      this.stopAutoScroll();
    }

    // Calcular el offset para centrar los productos
    // Si hay espacio sobrante, centramos los productos
    const totalCardsWidth = visibleCards * cardWidthWithGap - this.gap;
    const remainingSpace = this.wrapperWidth - totalCardsWidth;
    this.offset = Math.max(0, remainingSpace / 2);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['productIds'] && !changes['productIds'].firstChange) {
      this.setupExtendedIds();
      // Recalcular centrado después de cambiar los productos
      setTimeout(() => {
        this.calculateCentering();
        this.setupExtendedIds(); // Reconfigurar después de calcular si caben todos
      }, 0);
    }

    if (changes['size'] && !changes['size'].firstChange) {
      this.updateCardWidth();
      // Recalcular centrado después de cambiar el tamaño
      setTimeout(() => {
        this.calculateCentering();
        this.setupExtendedIds(); // Reconfigurar después de calcular si caben todos
      }, 0);
    }
  }

  setupExtendedIds(): void {
    if (this.productIds.length === 0) {
      this.extendedProductIds = [];
      return;
    }

    // Si todos los productos caben en pantalla, no duplicar
    if (this.allProductsFit) {
      this.extendedProductIds = [...this.productIds];
      this.currentIndex = 0;
      return;
    }

    // Si no caben todos, duplicar solo 2 veces para scroll infinito
    this.extendedProductIds = [
      ...this.productIds, // Copia 1
      ...this.productIds  // Copia 2
    ];
    // Empezar en la posición +1 para mejor acomodo visual
    this.currentIndex = 1;
  }

  ngOnDestroy(): void {
    this.stopAutoScroll();
  }

  // Eliminados los listeners de mouseenter/mouseleave para que el auto-scroll
  // se detenga permanentemente cuando el usuario interactúa

  onTouchStart(event: TouchEvent): void {
    // No permitir drag si todos los productos caben
    if (this.allProductsFit) {
      return;
    }
    // Detener auto-scroll permanentemente cuando el usuario interactúa
    this.stopAutoScroll();
    this.userHasInteracted = true;
    this.isDragging = true;
    this.touchStartX = event.touches[0].clientX;
    this.dragOffset = 0;
    this.isTransitioning = false; // Desactivar transición durante el drag
  }

  onTouchMove(event: TouchEvent): void {
    if (!this.isDragging) return;

    this.touchEndX = event.touches[0].clientX;
    this.dragOffset = this.touchEndX - this.touchStartX;

    // Prevenir scroll vertical mientras se hace swipe horizontal
    if (Math.abs(this.dragOffset) > 10) {
      event.preventDefault();
    }
  }

  onTouchEnd(event: TouchEvent): void {
    if (!this.isDragging) return;

    this.isDragging = false;
    this.isTransitioning = true; // Reactivar transición

    // No permitir swipe si todos los productos caben
    if (this.allProductsFit) {
      this.dragOffset = 0;
      this.touchStartX = 0;
      this.touchEndX = 0;
      return;
    }

    const swipeThreshold = 50; // Mínimo de píxeles para considerar un swipe
    const swipeDistance = this.touchEndX - this.touchStartX;

    if (Math.abs(swipeDistance) > swipeThreshold) {
      // El usuario hizo un swipe válido, detener auto-scroll permanentemente
      this.stopAutoScroll();
      this.userHasInteracted = true;

      if (swipeDistance > 0) {
        // Swipe hacia la derecha -> ir al anterior
        this.prev();
      } else {
        // Swipe hacia la izquierda -> ir al siguiente
        this.next();
      }
    }

    // Resetear valores
    this.dragOffset = 0;
    this.touchStartX = 0;
    this.touchEndX = 0;
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateCardWidth();
    this.calculateCentering();
    // Reconfigurar después de recalcular si caben todos
    setTimeout(() => {
      this.setupExtendedIds();
    }, 0);
  }

  startAutoScroll(): void {
    // No iniciar auto-scroll si el usuario ya ha interactuado o si todos los productos caben
    if (this.userHasInteracted || this.allProductsFit) {
      return;
    }

    if (this.autoScrollInterval) {
      this.stopAutoScroll();
    }
    this.autoScrollInterval = setInterval(() => {
      if (!this.isPaused && !this.userHasInteracted && !this.allProductsFit) {
        this.next();
      }
    }, 4000);
  }

  stopAutoScroll(): void {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
      this.autoScrollInterval = null;
    }
  }

  pauseAutoScroll(): void {
    this.isPaused = true;
  }

  resumeAutoScroll(): void {
    this.isPaused = false;
  }

  next(): void {
    if (this.productIds.length === 0 || this.allProductsFit) return;
    this.isTransitioning = true;

    // Calcular cuántos elementos avanzar según el tamaño y elementos visibles
    // Para elementos pequeños, avanzar más elementos a la vez para mejor UX
    let cardsToMove = 1; // Por defecto, mover 1 elemento

    if (this.wrapperWidth > 0) {
      const cardWidthWithGap = this.cardWidth + this.gap;
      const visibleCards = Math.floor(this.wrapperWidth / cardWidthWithGap);

      if (visibleCards > 1) {
        // Si hay más de 1 elemento visible, mover aproximadamente la mitad
        cardsToMove = Math.max(1, Math.floor(visibleCards * 0.6));
      } else if (visibleCards === 1 && this.cardWidth < 200) {
        // Para elementos muy pequeños en móvil, mover 2-3 a la vez
        cardsToMove = 2;
      }
    }

    this.currentIndex += cardsToMove;

    // Calcular el umbral para reposicionar (cerca del final de la segunda copia)
    // Necesitamos asegurar que siempre haya suficientes productos visibles
    const totalExtended = this.extendedProductIds.length;
    const cardWidthWithGap = this.cardWidth + this.gap;
    const visibleCards = Math.ceil(this.wrapperWidth / cardWidthWithGap);
    // Reposicionar cuando estemos cerca del final de la segunda copia
    // Dejamos un margen de seguridad para evitar espacios en blanco
    const threshold = totalExtended - visibleCards;

    if (this.currentIndex >= threshold) {
      setTimeout(() => {
        this.isTransitioning = false;
        // Reposicionar al inicio de la primera copia manteniendo la posición relativa
        // Si estábamos en el índice X de la segunda copia, ir al índice X de la primera copia
        const positionInSecondCopy = this.currentIndex - this.productIds.length;
        this.currentIndex = positionInSecondCopy;
        // Reactivar la transición para el siguiente movimiento
        setTimeout(() => {
          this.isTransitioning = true;
        }, 50);
      }, 500); // Esperar a que termine la animación
    }
  }

  prev(): void {
    if (this.productIds.length === 0 || this.allProductsFit) return;
    this.isTransitioning = true;

    // Calcular cuántos elementos retroceder según el tamaño y elementos visibles
    // Para elementos pequeños, retroceder más elementos a la vez para mejor UX
    let cardsToMove = 1; // Por defecto, mover 1 elemento

    if (this.wrapperWidth > 0) {
      const cardWidthWithGap = this.cardWidth + this.gap;
      const visibleCards = Math.floor(this.wrapperWidth / cardWidthWithGap);

      if (visibleCards > 1) {
        // Si hay más de 1 elemento visible, mover aproximadamente la mitad
        cardsToMove = Math.max(1, Math.floor(visibleCards * 0.6));
      } else if (visibleCards === 1 && this.cardWidth < 200) {
        // Para elementos muy pequeños en móvil, mover 2-3 a la vez
        cardsToMove = 2;
      }
    }

    this.currentIndex -= cardsToMove;

    // Calcular el umbral para reposicionar (cerca del inicio de la primera copia)
    // Necesitamos asegurar que siempre haya suficientes productos visibles
    const cardWidthWithGap = this.cardWidth + this.gap;
    const visibleCards = Math.ceil(this.wrapperWidth / cardWidthWithGap);
    // Reposicionar cuando estemos cerca del inicio de la primera copia
    // Dejamos un margen de seguridad para evitar espacios en blanco
    const threshold = visibleCards;

    if (this.currentIndex < threshold) {
      setTimeout(() => {
        this.isTransitioning = false;
        // Reposicionar al final de la segunda copia manteniendo la posición relativa
        // Si estábamos en el índice X de la primera copia, ir al índice X de la segunda copia
        const positionInFirstCopy = this.currentIndex;
        this.currentIndex = this.productIds.length + positionInFirstCopy;
        // Reactivar la transición para el siguiente movimiento
        setTimeout(() => {
          this.isTransitioning = true;
        }, 50);
      }, 500); // Esperar a que termine la animación
    }
  }

  goToSlide(index: number): void {
    if (index >= 0 && index < this.productIds.length) {
      this.isTransitioning = true;
      // Si todos caben, usar el índice directamente
      if (this.allProductsFit) {
        this.currentIndex = index;
      } else {
        // Ajustar el índice para el array extendido (estamos en la primera copia)
        this.currentIndex = index;
      }
    }
  }

  getTransformValue(): number {
    // Calculamos el desplazamiento basado en el índice actual
    // Cada card tiene un ancho fijo más el gap
    const cardWidthWithGap = this.cardWidth + this.gap;
    const baseTransform = -(this.currentIndex * cardWidthWithGap);
    // Agregar el offset para centrar los productos
    // Si estamos arrastrando, agregar el offset del drag
    return baseTransform + this.offset + this.dragOffset;
  }

  canGoPrev(): boolean {
    // Solo permitir navegación si no todos los productos caben en pantalla
    return !this.allProductsFit && this.productIds.length > 0;
  }

  canGoNext(): boolean {
    // Solo permitir navegación si no todos los productos caben en pantalla
    return !this.allProductsFit && this.productIds.length > 0;
  }

  onPrevClick(): void {
    // Detener auto-scroll permanentemente cuando el usuario hace click
    this.stopAutoScroll();
    this.userHasInteracted = true;
    this.prev();
  }

  onNextClick(): void {
    // Detener auto-scroll permanentemente cuando el usuario hace click
    this.stopAutoScroll();
    this.userHasInteracted = true;
    this.next();
  }
}

