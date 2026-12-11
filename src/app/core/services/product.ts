
import { Injectable, Signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductResponse {
  success: boolean;
  data: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}
export interface ProductApiResponse {
  success: boolean;
  message: string;
  data: Product;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
    private http = inject(HttpClient);

  private apiUrl = 'http://localhost:3000/products';

  getProducts( query: () => Record<string, string | number | boolean>) {
   
    return httpResource<ProductResponse>(() => ({
      url: this.apiUrl,
      method: 'GET',
      params: query()
    }));
  }
  getProductById(id: string) {
  return this.http.get<any>(`${this.apiUrl}/${id}`);
}

  createProduct(formData: FormData): Observable<any> {
  return this.http.post(
    this.apiUrl,
    formData
  );
}

updateProduct(id: string, formData: FormData) {
  return this.http.patch<ProductApiResponse>(
    `${this.apiUrl}/${id}`,
    formData
  );
}

// for 

getProductsFromApi(page: number, limit: number) {
  return this.http.get<ProductResponse>(this.apiUrl, {
    params: {
      page,
      limit
    }
  });
}

deleteProduct(id: string) {
  return this.http.delete<ProductApiResponse>(
    `${this.apiUrl}/${id}`
  );
}
}
