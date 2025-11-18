import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {
  private readonly apiUrl = environment.apiUrl;

  constructor(
    private http: HttpClient
  ) {}

  // Metodo para agregar favorito, retorna boolean indicando exito
  addFavorite(productId: number): boolean {
    favorites.set(productId, true);
    return true;
    // return this.http.post<boolean>(`${this.apiUrl}/favorites/${productId}`, {});
  }

  // Metodo adicional para remover favorito, retorna boolean indicando exito
  removeFavorite(productId: number): boolean {
    const deleted = favorites.delete(productId);
    return deleted;
    // return this.http.delete<boolean>(`${this.apiUrl}/favorites/${productId}`);
  }
}

// MOCKS
// Almacena los IDs de los productos favoritos (productId -> boolean)
const favorites: Map<number, boolean> = new Map();

