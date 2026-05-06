import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Laptop } from '../../models/product.model';

@Component({
  selector: 'app-products-laptops',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products-laptops.component.html',
  styles: ``
})
export class ProductsLaptopsComponent implements OnInit {
  laptops = signal<Laptop[]>([]);
  loading = signal(true);
  totalCount = signal(0);
  openMenuId = signal<number | null>(null);
  expandedRowId = signal<number | null>(null);

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.productService.getLaptops().subscribe({
      next: (res) => {
        console.log('[Laptops] API response:', res);
        this.laptops.set(res.data);
        this.totalCount.set(res.total);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  toggleMenu(id: number): void {
    this.openMenuId.update(c => c === id ? null : id);
  }

  closeMenu(): void {
    this.openMenuId.set(null);
  }

  toggleExpand(id: number): void {
    this.expandedRowId.update(c => c === id ? null : id);
  }

  getStatusBadge(status: string): string {
    const s = status?.toUpperCase();
    switch (s) {
      case 'AVAILABLE': return 'bg-surface-container text-on-surface-variant';
      case 'SOLD': return 'bg-error-container/20 text-error';
      case 'RESERVED': return 'bg-tertiary-container text-on-tertiary-container';
      case 'DEFECTIVE': return 'bg-error-container/30 text-error';
      default: return 'bg-surface-container text-on-surface-variant';
    }
  }

  getStatusDot(status: string): string {
    const s = status?.toUpperCase();
    switch (s) {
      case 'AVAILABLE': return 'bg-primary';
      case 'SOLD': return 'bg-error';
      case 'RESERVED': return 'bg-tertiary';
      case 'DEFECTIVE': return 'bg-error';
      default: return 'bg-outline';
    }
  }
}
