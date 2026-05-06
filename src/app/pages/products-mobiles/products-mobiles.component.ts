import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Mobile } from '../../models/product.model';

@Component({
  selector: 'app-products-mobiles',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products-mobiles.component.html',
  styles: ``
})
export class ProductsMobilesComponent implements OnInit {
  mobiles = signal<Mobile[]>([]);
  loading = signal(true);
  totalCount = signal(0);
  openMenuId = signal<number | null>(null);
  expandedRowId = signal<number | null>(null);

  // Pagination
  currentPage = signal(1);
  pageSize = signal(10);
  totalPages = computed(() => Math.max(1, Math.ceil(this.totalCount() / this.pageSize())));

  /** Visible page numbers for the pagination bar */
  visiblePages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const pages: number[] = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);
      if (current > 3) pages.push(-1); // ellipsis
      const start = Math.max(2, current - 1);
      const end = Math.min(total - 1, current + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (current < total - 2) pages.push(-1); // ellipsis
      pages.push(total);
    }
    return pages;
  });

  /** Range text: e.g. "1 – 10" */
  rangeStart = computed(() => (this.currentPage() - 1) * this.pageSize() + 1);
  rangeEnd = computed(() => Math.min(this.currentPage() * this.pageSize(), this.totalCount()));

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadPage(1);
  }

  loadPage(page: number): void {
    if (page < 1 || page > this.totalPages() && this.totalPages() > 0) return;
    this.loading.set(true);
    this.expandedRowId.set(null);
    this.openMenuId.set(null);

    this.productService.getMobiles(page, this.pageSize()).subscribe({
      next: (res) => {
        this.mobiles.set(res.data);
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

  getStatusBadge(status?: string): string {
    switch (status) {
      case 'available': return 'bg-surface-container text-on-surface-variant';
      case 'sold': return 'bg-error-container/20 text-error';
      case 'reserved': return 'bg-tertiary-container text-on-tertiary-container';
      default: return 'bg-surface-container text-on-surface-variant';
    }
  }

  getStatusDot(status?: string): string {
    switch (status) {
      case 'available': return 'bg-primary';
      case 'sold': return 'bg-error';
      case 'reserved': return 'bg-tertiary';
      default: return 'bg-outline';
    }
  }

  formatPrice(price: number): string {
    return '₹' + price.toLocaleString('en-IN');
  }
}
