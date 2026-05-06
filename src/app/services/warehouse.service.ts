import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Warehouse, WarehouseListResponse } from '../models/warehouse.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WarehouseService {
  private readonly apiUrl = `${environment.apiUrl}/warehouses`;

  constructor(private http: HttpClient) { }

  /**
   * Fetches all warehouses.
   */
  getWarehouses(page = 1, pageSize = 10, status?: string): Observable<WarehouseListResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    if (status && status !== 'all') {
      params = params.set('status', status);
    }

    return this.http.get<WarehouseListResponse>(this.apiUrl, { params }).pipe(
      catchError(() => {
        return of({
          data: [],
          total: 0,
          page,
          pageSize
        } as WarehouseListResponse);
      })
    );
  }

  /**
   * Fetches a single warehouse by ID.
   */
  getWarehouseById(id: number): Observable<Warehouse> {
    return this.http.get<Warehouse>(`${this.apiUrl}/${id}`);
  }

  /**
   * Deletes a warehouse by ID (soft delete).
   */
  deleteWarehouse(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => of(undefined as unknown as void))
    );
  }
}
