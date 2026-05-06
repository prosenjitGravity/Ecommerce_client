import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MediaService, Banner } from '../../../services/media.service';
import { CmsRealtimeNotificationsService } from '../../../services/cms-realtime-notifications.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  banners = signal<Banner[]>([]);
  bannerCount = computed(() => this.banners().length);
  loading = signal(true);
  readonly realtimeNotifications = inject(CmsRealtimeNotificationsService);

  /** Skeleton placeholder array for the loading shimmer rows */
  readonly skeletonRows = [1, 2, 3];

  constructor(private mediaService: MediaService) {}

  ngOnInit(): void {
    this.mediaService.getBanners().subscribe({
      next: (data: unknown) => {
        // Normalize — handle plain array, {data:[]}, {banners:[]}, or {results:[]}
        const normalized = this._extractArray(data);
        this.banners.set(normalized);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  getBannerImageUrl(id: string): string {
    return this.mediaService.getBannerImageUrl(id);
  }

  /**
   * Safely extracts a Banner[] from any API response shape:
   *   []           → itself
   *   {data:[]}    → .data
   *   {banners:[]} → .banners
   *   {results:[]} → .results
   *   otherwise    → []
   */
  private _extractArray(res: unknown): Banner[] {
    if (Array.isArray(res)) return res as Banner[];
    if (res && typeof res === 'object') {
      const r = res as Record<string, unknown>;
      if (Array.isArray(r['data']))    return r['data'] as Banner[];
      if (Array.isArray(r['banners'])) return r['banners'] as Banner[];
      if (Array.isArray(r['results'])) return r['results'] as Banner[];
      if (Array.isArray(r['items']))   return r['items'] as Banner[];
    }
    return [];
  }

  dismissNotification(id: string): void {
    this.realtimeNotifications.notifications.update((current) =>
      current.filter((notification) => notification.id !== id),
    );
  }
}
