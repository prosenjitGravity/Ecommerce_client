import { Injectable, signal } from '@angular/core';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';

/**
 * RouteLoadingService
 * -------------------
 * Listens to Angular Router events to detect when a lazy-loaded chunk
 * is being fetched (NavigationStart → NavigationEnd/Cancel/Error).
 *
 * On GPRS / very slow networks, the gap between NavigationStart and
 * NavigationEnd can be minutes — this service exposes `isNavigating`
 * and `progress` signals that any component can use to show a loader.
 */
@Injectable({ providedIn: 'root' })
export class RouteLoadingService {
  /** True while Angular is downloading a lazy chunk and completing routing. */
  readonly isNavigating = signal(false);

  /** Fake-progress value (0–90 during loading, 100 on complete). */
  readonly progress = signal(0);

  private _timer: ReturnType<typeof setInterval> | null = null;

  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this._startLoading();
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this._stopLoading(event instanceof NavigationEnd);
      }
    });
  }

  private _startLoading(): void {
    this.isNavigating.set(true);
    this.progress.set(5);
    this._clearTimer();

    // Simulate progress ticking up to 90% while waiting for chunk download
    this._timer = setInterval(() => {
      const current = this.progress();
      if (current < 90) {
        // Slow initial crawl to reflect real chunk download wait
        const increment = current < 30 ? 4 : current < 60 ? 2 : 0.5;
        this.progress.set(Math.min(90, current + increment));
      }
    }, 300);
  }

  private _stopLoading(success: boolean): void {
    this._clearTimer();
    if (success) {
      this.progress.set(100);
      // Brief delay so user sees 100% before hiding
      setTimeout(() => {
        this.isNavigating.set(false);
        this.progress.set(0);
      }, 350);
    } else {
      // On cancel / error: fade out quickly
      this.isNavigating.set(false);
      this.progress.set(0);
    }
  }

  private _clearTimer(): void {
    if (this._timer !== null) {
      clearInterval(this._timer);
      this._timer = null;
    }
  }
}
