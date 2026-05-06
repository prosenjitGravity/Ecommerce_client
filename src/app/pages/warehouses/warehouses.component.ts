import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { WarehouseService } from '../../services/warehouse.service';
import { Warehouse } from '../../models/warehouse.model';

@Component({
  selector: 'app-warehouses',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './warehouses.component.html',
  styles: ``
})
export class WarehousesComponent implements OnInit {
  warehouses = signal<Warehouse[]>([]);
  loading = signal(true);
  totalCount = signal(0);
  currentPage = signal(1);
  statusFilter = signal<string>('all');
  openMenuId = signal<number | null>(null);

  activeCount = computed(() => this.warehouses().filter(w => w.status === 'active').length);
  maintenanceCount = computed(() => this.warehouses().filter(w => w.status === 'maintenance').length);
  inactiveCount = computed(() => this.warehouses().filter(w => w.status === 'inactive').length);

  constructor(private warehouseService: WarehouseService) { }

  ngOnInit(): void {
    this.loadWarehouses();
  }

  loadWarehouses(): void {
    this.loading.set(true);
    this.warehouseService.getWarehouses(this.currentPage(), 10, this.statusFilter()).subscribe({
      next: (response) => {
        console.log("response : ", response);

        this.warehouses.set(response.data);
        this.totalCount.set(response.total ?? response.data?.length ?? 0);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  filterByStatus(status: string): void {
    this.statusFilter.set(status);
    this.currentPage.set(1);
    this.loadWarehouses();
  }

  toggleMenu(id: number): void {
    this.openMenuId.update(current => current === id ? null : id);
  }

  closeMenu(): void {
    this.openMenuId.set(null);
  }

  deleteWarehouse(id: number): void {
    this.closeMenu();
    this.warehouseService.deleteWarehouse(id).subscribe(() => {
      this.warehouses.update(list => list.filter(w => w.id !== id));
      this.totalCount.update(n => n - 1);
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'active': return 'bg-primary';
      case 'maintenance': return 'bg-tertiary';
      case 'inactive': return 'bg-error';
      default: return 'bg-outline';
    }
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'active': return 'bg-surface-container text-on-surface-variant';
      case 'maintenance': return 'bg-tertiary-container text-on-tertiary-container';
      case 'inactive': return 'bg-error-container/20 text-error';
      default: return 'bg-surface-container text-on-surface-variant';
    }
  }
}
