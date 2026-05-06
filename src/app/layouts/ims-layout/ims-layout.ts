import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-ims-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './ims-layout.html',
  styleUrl: './ims-layout.css',
})
export class ImsLayout {
  protected sidebarCollapsed = signal(typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  toggleSidebar() {
    this.sidebarCollapsed.update(v => !v);
  }

  closeSidebarOnMobile() {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      this.sidebarCollapsed.set(true);
    }
  }
}
