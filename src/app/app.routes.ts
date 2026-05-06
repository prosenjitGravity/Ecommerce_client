import { Routes } from '@angular/router';

import { InventoryListComponent } from './pages/inventory-list/inventory-list.component';
import { WarehouseFormComponent } from './pages/warehouse-form/warehouse-form.component';
import { ArchitecturalLedgerComponent } from './pages/architectural-ledger/architectural-ledger.component';
import { WarehouseDetailsComponent } from './pages/warehouse-details/warehouse-details.component';
import { WarehousesComponent } from './pages/warehouses/warehouses.component';
import { ProductsLaptopsComponent } from './pages/products-laptops/products-laptops.component';
import { ProductsMobilesComponent } from './pages/products-mobiles/products-mobiles.component';

import { ImsLayout } from './layouts/ims-layout/ims-layout';
import { CmsAdminLayout } from './layouts/cms-admin-layout/cms-admin-layout';
import { ShopLayout } from './layouts/shop-layout/shop-layout';

export const routes: Routes = [
  {
    path: '',
    component: ImsLayout,
    children: [
      { path: '', redirectTo: 'inventory', pathMatch: 'full' },
      { path: 'inventory', component: InventoryListComponent },
      { path: 'warehouses', component: WarehousesComponent },
      { path: 'warehouse-form', component: WarehouseFormComponent },
      { path: 'inventory-movement', loadComponent: () => import('./pages/inventory-movement/inventory-movement').then(c => c.InventoryMovement) },
      { path: 'architectural-ledger', component: ArchitecturalLedgerComponent },
      { path: 'warehouse-details', component: WarehouseDetailsComponent },
      { path: 'products/laptops', component: ProductsLaptopsComponent },
      { path: 'products/mobiles', component: ProductsMobilesComponent },
    ]
  },
  {
    path: 'cms/admin',
    component: CmsAdminLayout,
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/cms-admin/dashboard/dashboard').then(c => c.Dashboard)
      },
      {
        path: 'campaigns',
        loadComponent: () => import('./pages/cms-admin/campaigns/campaigns').then(c => c.Campaigns)
      },
      {
        path: 'products',
        loadComponent: () => import('./pages/cms-admin/products/products').then(c => c.Products)
      },
      {
        path: 'media',
        loadComponent: () => import('./pages/cms-admin/media/media').then(c => c.Media)
      },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  {
    path: 'shop',
    component: ShopLayout,
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/shop/home/home').then(c => c.Home)
      }
    ]
  }
];
