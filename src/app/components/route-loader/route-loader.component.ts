import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouteLoadingService } from '../../services/route-loading.service';

/**
 * RouteLoaderComponent
 * --------------------
 * A top-of-page progress bar that appears whenever Angular is navigating
 * to a lazy-loaded route (downloading a chunk). Visible on GPRS/slow networks
 * where chunk downloads can take many seconds or minutes.
 *
 * Place <app-route-loader> in app.html, above <router-outlet>.
 */
@Component({
  selector: 'app-route-loader',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (loader.isNavigating()) {
      <!-- Full-screen backdrop: blocks interaction, shows spinner -->
      <div class="rl-backdrop" role="status" aria-live="polite" aria-label="Loading page content…">

        <!-- Slim top progress bar -->
        <div class="rl-bar-track">
          <div class="rl-bar" [style.width.%]="loader.progress()"></div>
        </div>

        <!-- Centered spinner card -->
        <div class="rl-card">
          <div class="rl-spinner" aria-hidden="true">
            <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="25" cy="25" r="20" stroke="#e2e8f0" stroke-width="4"/>
              <circle cx="25" cy="25" r="20" stroke="#3b82f6" stroke-width="4"
                      stroke-linecap="round"
                      [attr.stroke-dasharray]="'125.66'"
                      [attr.stroke-dashoffset]="125.66 - (loader.progress() / 100 * 125.66)"
                      style="transition: stroke-dashoffset 0.3s ease; transform-origin: center; transform: rotate(-90deg);"/>
            </svg>
          </div>
          <p class="rl-label">Loading page…</p>
          <p class="rl-sub">Please wait — downloading resources</p>
          <div class="rl-pct">{{ loader.progress() | number:'1.0-0' }}%</div>
        </div>
      </div>
    }
  `,
  styles: [`
    /* ── Backdrop ── */
    .rl-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(10, 14, 23, 0.72);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      animation: rl-fade-in 0.15s ease-out;
    }

    @keyframes rl-fade-in {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    /* ── Top progress bar ── */
    .rl-bar-track {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: rgba(59, 130, 246, 0.2);
    }

    .rl-bar {
      height: 100%;
      background: linear-gradient(90deg, #3b82f6, #60a5fa);
      transition: width 0.3s ease;
      box-shadow: 0 0 8px rgba(59, 130, 246, 0.6);
    }

    /* ── Spinner card ── */
    .rl-card {
      background: #ffffff;
      border-radius: 1rem;
      padding: 2rem 2.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255,255,255,0.08);
      min-width: 200px;
    }

    .rl-spinner {
      width: 56px;
      height: 56px;
    }

    .rl-spinner svg {
      width: 100%;
      height: 100%;
      animation: rl-rotate 1.8s linear infinite;
    }

    @keyframes rl-rotate {
      to { transform: rotate(360deg); }
    }

    .rl-label {
      margin: 0;
      font-size: 0.875rem;
      font-weight: 700;
      color: #0f172a;
      font-family: 'Inter', sans-serif;
    }

    .rl-sub {
      margin: 0;
      font-size: 0.72rem;
      color: #94a3b8;
      font-family: 'Inter', sans-serif;
      text-align: center;
    }

    .rl-pct {
      font-size: 1.5rem;
      font-weight: 800;
      color: #3b82f6;
      font-family: 'Inter', sans-serif;
      line-height: 1;
    }
  `]
})
export class RouteLoaderComponent {
  readonly loader = inject(RouteLoadingService);
}
