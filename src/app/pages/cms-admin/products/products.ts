import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryService } from '../../../services/inventory.service';
import { InventoryItem } from '../../../models/inventory.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  inventory = signal<InventoryItem[]>([]);
  totalCount = signal(0);
  loading = signal(true);
  currentPage = signal(1);
  pageSize = signal(10);

  // Mock array for placeholder images matching the "Precision Curator" design
  private readonly IMAGES = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAo9C349mMVOIHKYGVqK8YnhoZclnfQfbX-pmrWWhWZnarswb-VU2cOPFf9rXcSHANjHfmcaIkJQovPG_-p030OAgfT0YljKCryAFeeFsIxd2n1DDg6J3n7QxpBoJlwWR0yHra6IOrycadYp4S7wn-G0CHp94JfbWHeYaBIoxZ_12luX11-dPAn348Phu7g3OrlWE2amMKBG2DpeRb4xbNI1x5maCKWuAjt9tbVQFKPu73m1xyIpIPAAWRbkJkgUlnth2_zOQpTtUI',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAFV8Aw590Sjr0ClT57sQWx3pOLfWWNSVGiknbNpBrqd-7Lb26hJrMULyWWW8OctFRYykovznGJYd0zg1hnxBh4mlDS-pwKgrDSNIDTtYJiHz9EiAyte4YyfUQYA_iHY22Fy0APaGyfW48DPyBt3ZyabL4k5T3zGrIkT71yWjv-aQvYu-auefmxdE6ti2oM8RU8txUHAj-ptCEsFRIvKhdik1GSL011qmVEHy2mrQ-7nmptirArmWiru1LLlUA__vxwbDGIoWae6YM',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAF8htyMdYkvYQPfg8IU3LA28Lf4oU33TDv_UZoQ60Yrq2mDAhDz1olwKGWCKrOqTsLjpJUHrgNq5a02LHtHo210PBnfbMix4gH4FAH7s67SAtdhvhVbv2whwXo13a6PKyHkCxoj_blK-mkKGVvsePFcz9OWEvVYXJIjRyj5rHs-jHjS7yWVCldlLhzTkulw48g5e7PRtQiNJdCEm68kJL4twYe8U6pvPtAxtX2_tZjk9uNrqiazRqVLOJ4_TPLAXhi1tch9zGewwg',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCt1mLsOn6euk_VP1XdLPCt0BLEJj9hHSopKf1hnTFf1iXB0XwU8ERSx2XA3QlCxZ23qlCqcuMkfMrz-5Lc_CPB6ycivpDmUU71dKE9pKq3ABU1_njkw_kne2OMToFsPiFGhtlKDS_y4HNH-WpKuvKGWc6XfxqJTVvdyMM3OAseMcmO7ZTc0F0mjL9JbkR5hcQZKjeRvi4Xjx37y88EY52vxr8LvuQvu_v_t2ovJ-XZqswjHgB_K_V71NGDqIM-URxz0Zmq-FAGYMk',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBXe_I6fnXwJRmG6IIBHMntAY4GF8YAfYTWEXILViCnkc9Dlk3ZlCbD0KEHjr37ii9mtiiBkSBlU-Gwi2Y89r25tdG7HsUh6btSho_09VCq_plRiB-DODoeb8CxptEaPr2GODaobzsDnBcVLy92Yh_HqfENc2V4BhHydpV1KMe0QD-i1WUgIGb9gxakM9WvaMpSKkkTjZOqlwkJ_n5LltjKjVw6prW4bXPQw2bJmLjROV_NAbz93DzXTmZ121pPTETiUP6aSqMDR6Y',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDdpiG8W8dz8bvpWSgnLAP3rUmvu6rF7PkYxGbIntoKN3_GEEWRbwR61Ket7MLPQ7tRSSS53xmol-2i-ILeODpRx09zPb1JgDIXjOdWclfuf6gq_5vgYvAXK18qp1HU9Sgo4c7HZmZirQ-ZxmUbnjYi3fi6n5CWbR9OMZuQFCbBPta7a5SvsWHL2bBjfA3Q2Z89wlb_SfzueBe3cpFkchyI75QkofrdTQ5DfM4EsXBmzBgBsxyB7u29hPL_Cv1sEelD91vMKehSH-4'
  ];

  totalPages = computed(() => Math.max(1, Math.ceil(this.totalCount() / this.pageSize())));
  rangeStart = computed(() => (this.currentPage() - 1) * this.pageSize() + 1);
  rangeEnd = computed(() => Math.min(this.currentPage() * this.pageSize(), this.totalCount()));

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.loadPage(1);
  }

  loadPage(page: number): void {
    if (page < 1 || (page > this.totalPages() && this.totalPages() > 0)) return;
    this.loading.set(true);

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

  prevPage(): void { this.loadPage(this.currentPage() - 1); }
  nextPage(): void { this.loadPage(this.currentPage() + 1); }

  getImageForSku(sku: string): string {
    if (!sku) return this.IMAGES[0];
    const index = Math.abs(sku.split('').reduce((a, b) => {a = ((a << 5) - a) + b.charCodeAt(0); return a&a}, 0)) % this.IMAGES.length;
    return this.IMAGES[index];
  }

  availablePercent(item: InventoryItem): number {
    return item.quantity > 0 ? Math.floor((item.availableQuantity / item.quantity) * 100) : 0;
  }

  reservedPercent(item: InventoryItem): number {
    return item.quantity > 0 ? Math.ceil((item.reservedQuantity / item.quantity) * 100) : 0;
  }

  formatPrice(price: number): string {
    return `₹${(price || 0).toLocaleString('en-IN')}`;
  }
}
