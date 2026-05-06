import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryService } from '../../services/inventory.service';
import { InventoryItem } from '../../models/inventory.model';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory-list.component.html',
  styles: ``
})
export class InventoryListComponent implements OnInit {
  inventory = signal<InventoryItem[]>([]);
  loading = signal(true);
  totalCount = signal(0);
  openMenuId = signal<number | null>(null);
  expandedRowId = signal<number | null>(null);

  // Pagination
  currentPage = signal(1);
  pageSize = signal(10);
  totalPages = computed(() => Math.max(1, Math.ceil(this.totalCount() / this.pageSize())));

  visiblePages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const pages: number[] = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);
      if (current > 3) pages.push(-1);
      const start = Math.max(2, current - 1);
      const end = Math.min(total - 1, current + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (current < total - 2) pages.push(-1);
      pages.push(total);
    }
    return pages;
  });

  rangeStart = computed(() => (this.currentPage() - 1) * this.pageSize() + 1);
  rangeEnd = computed(() => Math.min(this.currentPage() * this.pageSize(), this.totalCount()));

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.loadPage(1);
  }

  loadPage(page: number): void {
    if (page < 1 || (page > this.totalPages() && this.totalPages() > 0)) return;
    this.loading.set(true);
    this.expandedRowId.set(null);
    this.openMenuId.set(null);

    this.inventoryService.getInventory(page, this.pageSize()).subscribe({
      next: (res) => {
        this.inventory.set(res.data);
        this.totalCount.set(res.total);
        this.currentPage.set(page);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  goToPage(page: number): void {
    if (page !== this.currentPage()) this.loadPage(page);
  }

  prevPage(): void {
    this.loadPage(this.currentPage() - 1);
  }

  nextPage(): void {
    this.loadPage(this.currentPage() + 1);
  }

  toggleMenu(id: number): void {
    this.openMenuId.update(current => current === id ? null : id);
  }

  closeMenu(): void {
    this.openMenuId.set(null);
  }

  toggleExpand(id: number): void {
    this.expandedRowId.update(c => c === id ? null : id);
  }

  getStatusBadgeClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'available': return 'bg-surface-container text-on-surface-variant';
      case 'sold': return 'bg-error-container/20 text-error';
      case 'reserved': return 'bg-tertiary-container text-on-tertiary-container';
      case 'defective': return 'bg-error-container/30 text-error';
      default: return 'bg-surface-container text-on-surface-variant';
    }
  }

  getStatusDotClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'available': return 'bg-primary';
      case 'sold': return 'bg-error';
      case 'reserved': return 'bg-tertiary';
      case 'defective': return 'bg-error';
      default: return 'bg-outline';
    }
  }

  getWarehouseStatusBadge(status: string): string {
    switch (status?.toLowerCase()) {
      case 'active': return 'bg-surface-container text-on-surface-variant';
      case 'maintenance': return 'bg-tertiary-container text-on-tertiary-container';
      case 'inactive': return 'bg-error-container/20 text-error';
      default: return 'bg-surface-container text-on-surface-variant';
    }
  }

  getWarehouseStatusDot(status: string): string {
    switch (status?.toLowerCase()) {
      case 'active': return 'bg-primary';
      case 'maintenance': return 'bg-tertiary';
      case 'inactive': return 'bg-error';
      default: return 'bg-outline';
    }
  }

  capacityPercent(item: InventoryItem): number {
    return item.capacity > 0
      ? Math.round((item.capacityUsage / item.capacity) * 100)
      : 0;
  }

  stockPercent(item: InventoryItem): number {
    return item.quantity > 0
      ? Math.round((item.availableQuantity / item.quantity) * 100)
      : 0;
  }

  isLowStock(item: InventoryItem): boolean {
    return item.availableQuantity <= item.reorderLevel;
  }

  formatPrice(price: number): string {
    return '₹' + price.toLocaleString('en-IN');
  }
}
