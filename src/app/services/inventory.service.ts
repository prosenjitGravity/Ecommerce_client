import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { InventoryItem, InventoryListResponse } from '../models/inventory.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private readonly apiUrl = `${environment.apiUrl}/inventories`;

  private http = inject(HttpClient);
  constructor() { }

  getInventory(page = 1, pageSize = 10): Observable<InventoryListResponse> {
    return this.http.get<any>(this.apiUrl, {
      params: {}
    }).pipe(
      map(response => {
        const data = Array.isArray(response) ? response : (response.data || []);
        return {
          data: data as InventoryItem[],
          total: response.total || data.length,
          page: response.page || page,
          pageSize: response.pageSize || pageSize
        } as InventoryListResponse;
      }),
      catchError((err) => {
        console.error('[InventoryService] getInventory failed:', err);
        return of({ data: [], total: 0, page, pageSize } as InventoryListResponse);
      })
    );
  }

  logMovement(payload: any): Observable<any> {
    const url = `${environment.apiUrl}/manage-stocks/inbound-stock`;
    return this.http.post<any>(url, payload).pipe(
      catchError((err) => {
        console.error('[InventoryService] logMovement failed:', err);
        throw err;
      })
    );
  }
}
