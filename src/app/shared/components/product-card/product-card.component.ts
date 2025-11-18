import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { FavoriteService } from '../../../core/services/favorite.service';
import { IProduct } from '../../../core/models/product.model';
import { PricePipe } from '../../pipes/price.pipe';

export type ProductCardSize = 'small' | 'medium' | 'large';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, PricePipe],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
  @Input({ required: true }) productId!: number;
  @Input() size: ProductCardSize = 'medium';

  product: IProduct | null = null;
  imageUrl: string | null = null;
  isLoading = true;
  isFavorite = false;
  otherModelsImages: Map<number, string> = new Map();

  constructor(
    private productService: ProductService,
    private favoriteService: FavoriteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProduct();
  }

  // Carga los datos del producto
  loadProduct(): void {
    this.isLoading = true;
    this.productService.getProductById(this.productId).subscribe({
      next: (product) => {
        this.product = product;
        this.isFavorite = product.isFavorite || false;
        this.loadImage();
      },
      error: (error) => {
        console.error('Error loading product:', error);
        this.isLoading = false;
      }
    });
  }

  // Carga la imagen del producto
  loadImage(): void {
    if (!this.product) return;

    // Usar el id del producto para obtener la imagen
    this.productService.getProductImageById(this.product.id).subscribe({
      next: (url) => {
        this.imageUrl = url;
        this.loadOtherModelsImages();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading image:', error);
        this.isLoading = false;
      }
    });
  }

  // Carga las imágenes de los otros modelos (miniaturas)
  loadOtherModelsImages(): void {
    if (!this.product || !this.product.otherModels || this.product.otherModels.length === 0) {
      return;
    }

    this.product.otherModels.forEach((modelId) => {
      // Usar el mismo imageId o el modelId para obtener la imagen
      this.productService.getProductImageById(modelId).subscribe({
        next: (url: string) => {
          this.otherModelsImages.set(modelId, url);
        },
      error: (error: unknown) => {
        console.error(`Error loading image for model ${modelId}:`, error);
      }
      });
    });
  }

  // Obtiene la URL de la imagen de un modelo específico
  getModelImageUrl(modelId: number): string | null {
    return this.otherModelsImages.get(modelId) || null;
  }

  // Verifica si el producto está en favoritos
  isProductFavorite(): boolean {
    if (!this.product) return false;
    return this.product.isFavorite || false;
  }

  // Cambia el estado de favorito del producto
  toggleFavorite(event: Event): void {
    event.stopPropagation(); // Prevenir navegación cuando se hace click en el favorito
    if (!this.product) return;

    if (this.product.isFavorite) {
      // Remover de favoritos
      const success = this.favoriteService.removeFavorite(this.product.id);
      if (success) {
        this.product.isFavorite = false;
        this.isFavorite = false;
      }
    } else {
      // Agregar a favoritos
      const success = this.favoriteService.addFavorite(this.product.id);
      if (success) {
        this.product.isFavorite = true;
        this.isFavorite = true;
      }
    }
  }

  // Navega al detalle del producto
  navigateToProduct(id: number, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.router.navigate(['/product', id]);
  }

  // Cambia al producto/variante seleccionado (otros modelos)
  selectOtherModel(id: number, event: Event): void {
    event.stopPropagation();
    // Navegar al producto/variante seleccionado
    this.navigateToProduct(id, event);
  }
}

