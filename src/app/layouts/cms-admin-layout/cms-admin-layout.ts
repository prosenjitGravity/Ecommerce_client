import { Component, DestroyRef, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouteLoadingService } from '../../services/route-loading.service';
import { CmsRealtimeNotificationsService } from '../../services/cms-realtime-notifications.service';

@Component({
  selector: 'app-cms-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './cms-admin-layout.html',
  styleUrl: './cms-admin-layout.css',
})
export class CmsAdminLayout {
  readonly routeLoader = inject(RouteLoadingService);
  readonly notifications = inject(CmsRealtimeNotificationsService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.notifications.connect();
    this.destroyRef.onDestroy(() => this.notifications.disconnect());
  }

  formatTimestamp(value: string): string {
    return new Date(value).toLocaleString();
  }
}
