import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventoryService } from '../../../services/inventory.service';
import { InventoryItem } from '../../../models/inventory.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  inventory = signal<InventoryItem[]>([]);
  featuredItems = computed(() => this.inventory().slice(0, 4));

  private readonly IMAGES = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAo9C349mMVOIHKYGVqK8YnhoZclnfQfbX-pmrWWhWZnarswb-VU2cOPFf9rXcSHANjHfmcaIkJQovPG_-p030OAgfT0YljKCryAFeeFsIxd2n1DDg6J3n7QxpBoJlwWR0yHra6IOrycadYp4S7wn-G0CHp94JfbWHeYaBIoxZ_12luX11-dPAn348Phu7g3OrlWE2amMKBG2DpeRb4xbNI1x5maCKWuAjt9tbVQFKPu73m1xyIpIPAAWRbkJkgUlnth2_zOQpTtUI',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAFV8Aw590Sjr0ClT57sQWx3pOLfWWNSVGiknbNpBrqd-7Lb26hJrMULyWWW8OctFRYykovznGJYd0zg1hnxBh4mlDS-pwKgrDSNIDTtYJiHz9EiAyte4YyfUQYA_iHY22Fy0APaGyfW48DPyBt3ZyabL4k5T3zGrIkT71yWjv-aQvYu-auefmxdE6ti2oM8RU8txUHAj-ptCEsFRIvKhdik1GSL011qmVEHy2mrQ-7nmptirArmWiru1LLlUA__vxwbDGIoWae6YM',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAF8htyMdYkvYQPfg8IU3LA28Lf4oU33TDv_UZoQ60Yrq2mDAhDz1olwKGWCKrOqTsLjpJUHrgNq5a02LHtHo210PBnfbMix4gH4FAH7s67SAtdhvhVbv2whwXo13a6PKyHkCxoj_blK-mkKGVvsePFcz9OWEvVYXJIjRyj5rHs-jHjS7yWVCldlLhzTkulw48g5e7PRtQiNJdCEm68kJL4twYe8U6pvPtAxtX2_tZjk9uNrqiazRqVLOJ4_TPLAXhi1tch9zGewwg',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCt1mLsOn6euk_VP1XdLPCt0BLEJj9hHSopKf1hnTFf1iXB0XwU8ERSx2XA3QlCxZ23qlCqcuMkfMrz-5Lc_CPB6ycivpDmUU71dKE9pKq3ABU1_njkw_kne2OMToFsPiFGhtlKDS_y4HNH-WpKuvKGWc6XfxqJTVvdyMM3OAseMcmO7ZTc0F0mjL9JbkR5hcQZKjeRvi4Xjx37y88EY52vxr8LvuQvu_v_t2ovJ-XZqswjHgB_K_V71NGDqIM-URxz0Zmq-FAGYMk'
  ];

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.inventoryService.getInventory(1, 10).subscribe({
      next: (res) => this.inventory.set(res.data),
      error: () => console.error('Failed to load inventory')
    });
  }

  getImageForIndex(index: number): string {
    return this.IMAGES[index % this.IMAGES.length];
  }

  formatPrice(price: number): string {
    return `₹${(price || 0).toLocaleString('en-IN')}`;
  }
}
