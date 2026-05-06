import { Injectable, computed, signal } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../environments/environment';
import { CmsNotification } from '../models/cms-notification.model';

type ConnectionState = 'connecting' | 'connected' | 'disconnected';

const CMS_NOTIFICATION_EVENT = 'cms:notification';
const MAX_NOTIFICATIONS = 20;

@Injectable({
  providedIn: 'root',
})
export class CmsRealtimeNotificationsService {
  readonly notifications = signal<CmsNotification[]>([]);
  readonly panelOpen = signal(false);
  readonly connectionState = signal<ConnectionState>('disconnected');
  private readonly readIds = signal<Set<string>>(new Set());
  readonly unreadCount = computed(() =>
    this.notifications().filter((notification) => !this.readIds().has(notification.id)).length,
  );

  private socket: Socket | null = null;

  connect(): void {
    if (typeof window === 'undefined' || this.socket) {
      return;
    }

    this.connectionState.set('connecting');

    this.socket = io(environment.cmsSocketUrl, {
      withCredentials: true,
      transports: ['websocket', 'polling'],
    });

    this.socket.on('connect', () => {
      this.connectionState.set('connected');
    });

    this.socket.on('disconnect', () => {
      this.connectionState.set('disconnected');
    });

    this.socket.on('connect_error', () => {
      this.connectionState.set('disconnected');
    });

    this.socket.on(CMS_NOTIFICATION_EVENT, (notification: CmsNotification) => {
      this.notifications.update((current) => [notification, ...current].slice(0, MAX_NOTIFICATIONS));
    });
  }

  disconnect(): void {
    this.socket?.disconnect();
    this.socket = null;
    this.connectionState.set('disconnected');
  }

  togglePanel(): void {
    const next = !this.panelOpen();
    this.panelOpen.set(next);

    if (next) {
      this.markAllAsRead();
    }
  }

  markAllAsRead(): void {
    this.readIds.update((current) => {
      const next = new Set(current);
      for (const notification of this.notifications()) {
        next.add(notification.id);
      }
      return next;
    });
  }

  isRead(notificationId: string): boolean {
    return this.readIds().has(notificationId);
  }
}
