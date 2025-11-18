import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { IProduct, IDiscountInfo } from '../models/product.model';
import { ICategory } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  // TODO: Reemplazar con llamada real a API
  // Este servicio debe conectarse al backend para obtener datos de productos

  private readonly apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient
  ) {}

  // TODO: Reemplazar con llamada real a API
  // Metodo que obtiene un producto por su ID
  getProductById(id: number): Observable<IProduct> {
    const product = mockProducts.get(id);

    if (!product) {
      // Si no existe, retornar un producto por defecto
      return of({
        id,
        name: 'Producto no encontrado',
        description: 'Este producto no está disponible',
        price: 0,
        otherModels: []
      }).pipe(delay(700));
    }
    return of(product).pipe(delay(700));
    // return this.http.get<IProduct>(`${this.apiUrl}/products/${id}`);
  }

  // TODO: Reemplazar con llamada real a API
  // Metodo que obtiene las categorías principales
  getMainCategories(): Observable<ICategory[]> {
    return of(mockCategories).pipe(delay(500));
    // return this.http.get<ICategory[]>(`${this.apiUrl}/main-categories`);
  }

  // TODO: Reemplazar con llamada real a API
  // Metodo que obtiene un resumen de IDs de productos por categoria
  getProductIdsSummaryByCategory(categoryId: number): Observable<number[]> {
    const productIds = categoryProducts.get(categoryId) || [];
    return of(productIds).pipe(delay(500));
    // return this.http.get<number[]>(`${this.apiUrl}/categories/${categoryId}/products/summary`);
  }

  // TODO: Reemplazar con llamada real a API
  // Obtiene la URL de la imagen de un producto por su ID
  // El cache lo maneja el navegador automaticamente (header Cache-Control: max-age=3600 --> por env)
  getProductImageById(productId: number): Observable<string> {
    const imageUrl = productImages.get(productId) || 'assets/images/product/remeraNegra.png';
    return of(imageUrl).pipe(delay(200));
    // return this.http.get<string>(`${this.apiUrl}/products/${productId}/image`);
  }
}

// MOCKS
const mockProducts: Map<number, IProduct> = new Map([
    [1, {
      id: 1,
      name: 'Remera basica de algodon',
      description: 'Remera de algodon premium con costuras reforzadas, comoda y transpirable',
      price: 11475,
      discount: {
        originalPrice: 15300,
        discount: 25
      },
      otherModels: [2, 3]
    }],
    [2, {
      id: 2,
      name: 'Remera basica de algodon',
      description: 'Remera de algodon premium con costuras reforzadas, comoda y transpirable',
      price: 11475,
      discount: {
        originalPrice: 15300,
        discount: 25
      },
      otherModels: [1, 3]
    }],
    [3, {
      id: 3,
      name: 'Remera basica de algodon',
      description: 'Remera de algodon premium con costuras reforzadas, comoda y transpirable',
      price: 15300,
      otherModels: [1, 2]
    }],
    [4, {
      id: 4,
      name: 'Camisa formal hombre',
      description: 'Camisa de vestir elegante para ocasiones formales',
      price: 25000,
      discount: {
        originalPrice: 30000,
        discount: 17
      },
      otherModels: [5, 6]
    }],
    [5, {
      id: 5,
      name: 'Vestido casual mujer',
      description: 'Vestido cómodo y versátil para el día a día',
      price: 18000,
      otherModels: [4, 6]
    }],
    [6, {
      id: 6,
      name: 'Jeans unisex',
      description: 'Pantalón jean clásico, cómodo y duradero',
      price: 22000,
      discount: {
        originalPrice: 28000,
        discount: 21
      },
      otherModels: [4, 5]
    }],
    [7, {
      id: 7,
      name: 'Remera infantil',
      description: 'Remera cómoda y colorida para niños',
      price: 8500,
      otherModels: [8, 9]
    }],
    [8, {
      id: 8,
      name: 'Gorra deportiva',
      description: 'Gorra ajustable para actividades al aire libre',
      price: 12000,
      discount: {
        originalPrice: 15000,
        discount: 20
      },
      otherModels: [7, 9]
    }],
    [9, {
      id: 9,
      name: 'Bufanda de lana',
      description: 'Bufanda cálida y suave para el invierno',
      price: 9500,
      otherModels: [7, 8]
    }]
  ]);

// Mapeo de categorías a productos (categoryId -> productIds[])
const categoryProducts: Map<number, number[]> = new Map([
  [1, [1, 2, 3, 4, 5, 6]], // Popular
  [2, [4, 6]], // Hombres
  [3, [5]], // Mujeres
  [4, [6]], // Unisex
  [5, [7]], // Niños
  [6, [8, 9]] // Accesorios
]);

// Categorías principales
const mockCategories: ICategory[] = [
  { id: 1, name: 'Popular' },
  { id: 2, name: 'Hombres'},
  { id: 3, name: 'Mujeres'},
  { id: 4, name: 'Unisex' },
  { id: 5, name: 'Niños' },
  { id: 6, name: 'Accesorios' }
];

// Mapeo de IDs de productos a imágenes
const productImages: Map<number, string> = new Map([
  [1, 'assets/images/product/remeraNegra.png'],
  [2, 'assets/images/product/remeraRoja.png'],
  [3, 'assets/images/product/remeraNegra.png']
]);

