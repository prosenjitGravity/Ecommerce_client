import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, delay, map } from 'rxjs/operators';
import { Laptop, Mobile, Category, ProductListResponse } from '../models/product.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  // ─── Laptops ───
  getLaptops(page = 1, pageSize = 10): Observable<ProductListResponse<Laptop>> {
    return this.http.get<any>(`${this.apiUrl}/products/laptops`, {
      params: new HttpParams().set('page', page).set('pageSize', pageSize)
    }).pipe(
      map(response => {
        // Handle both wrapped { data: [...] } and raw array responses
        const data = Array.isArray(response) ? response : (response.data || []);
        return {
          data: data as Laptop[],
          total: response.total || data.length,
          page: response.page || page,
          pageSize: response.pageSize || pageSize
        } as ProductListResponse<Laptop>;
      }),
      catchError((err) => {
        console.error('[ProductService] getLaptops failed:', err);
        return of({ data: [], total: 0, page, pageSize } as ProductListResponse<Laptop>);
      })
    );
  }

  // ─── Mobiles ───
  getMobiles(page = 1, pageSize = 10): Observable<ProductListResponse<Mobile>> {
    return this.http.get<any>(`${this.apiUrl}/products/mobiles`, {
      params: new HttpParams().set('page', page).set('pageSize', pageSize)
    }).pipe(
      map(response => {
        const data = Array.isArray(response) ? response : (response.data || []);
        return {
          data: data as Mobile[],
          total: response.total || data.length,
          page: response.page || page,
          pageSize: response.pageSize || pageSize
        } as ProductListResponse<Mobile>;
      }),
      catchError((err) => {
        console.error('[ProductService] getMobiles failed:', err);
        return of({ data: [], total: 0, page, pageSize } as ProductListResponse<Mobile>);
      })
    );
  }

  // ─── Categories ───
  getCategories(type: 'laptop' | 'mobile'): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/categories/${type}`).pipe(
      catchError(() => of([]))
    );
  }
}
