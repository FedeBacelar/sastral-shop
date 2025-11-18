// DTO para informacion de descuento y precio anterior
export interface IDiscountInfo {
  originalPrice: number; // Precio anterior
  discount: number; // Porcentaje de descuento
}

// DTO del producto
export interface IProduct {
  id: number;
  name: string;
  description: string;
  price: number;
  discount?: IDiscountInfo;
  otherModels: number[]; // Array de IDs de otras variantes (IProduct.id)
  isFavorite?: boolean; // Indica si el producto esta guardado en favoritos por el usuario
}

