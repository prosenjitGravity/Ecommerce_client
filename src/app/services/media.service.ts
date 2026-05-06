import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface Banner {
  id: string;
  title?: string;
  altText?: string;
  displayOrder?: number;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class MediaService {
  readonly baseUrl = 'http://localhost:5000/api/media';

  constructor(private http: HttpClient) { }

  /** GET all banners */
  getBanners(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/banners`).pipe(
      catchError(err => {
        console.error('[MediaService] getBanners failed:', err);
        return of([]);
      })
    );
  }

  /**
   * POST /api/media/banners
   * Body: multipart/form-data
   * Fields: image (File), title, altText, displayOrder, isActive
   */
  uploadBanner(
    file: File,
    title: string,
    altText: string,
    displayOrder: number,
    isActive: boolean
  ): Observable<Banner> {
    const fd = new FormData();
    fd.append('image', file);
    fd.append('title', title);
    fd.append('altText', altText);
    fd.append('displayOrder', String(displayOrder));
    fd.append('isActive', String(isActive));
    return this.http.post<Banner>(`${this.baseUrl}/banners`, fd);
  }

  /** DELETE /api/media/banners/:id */
  deleteBanner(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/banners/${id}`).pipe(
      catchError(err => {
        console.error('[MediaService] deleteBanner failed:', err);
        throw err;
      })
    );
  }

  /** Image URL for a banner */
  getBannerImageUrl(id: string): string {
    return `${this.baseUrl}/banners/${id}/image`;
  }

  /** PATCH /api/media/banners/:id — toggle active */
  updateBanner(id: string, data: Partial<Banner>): Observable<Banner> {
    return this.http.patch<Banner>(`${this.baseUrl}/banners/${id}`, data).pipe(
      catchError(err => {
        console.error('[MediaService] updateBanner failed:', err);
        throw err;
      })
    );
  }
}
