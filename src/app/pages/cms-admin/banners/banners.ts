/**
 * @deprecated
 * This component is no longer used. The /cms/admin/banners route has been
 * replaced by /cms/admin/campaigns and /cms/admin/media.
 *
 * Kept here as an empty stub to avoid file system warnings.
 * The route is not registered in app.routes.ts.
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-banners-deprecated',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div style="padding:2rem;text-align:center">
      <p>This page has moved.</p>
      <a routerLink="/cms/admin/campaigns">Go to Campaigns</a>
    </div>
  `,
})
export class Banners {}
