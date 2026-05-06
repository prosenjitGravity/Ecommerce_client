// ─── Warehouse Inventory (per-product) ───
export interface ProductWarehouse {
  inventoryId: number;
  warehouseId: number;
  warehouseName: string;
  warehouseLocation: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  reorderLevel: number;
  lastUpdated: string;
}

// ─── Category ───
export interface Category {
  id: number;
  name: string;
  parentId?: number | null;
  description: string;
  warehouseId: number;
}

// ─── Laptop (matches real API) ───
export interface Laptop {
  id: number;
  name: string;
  brand: string;
  model: string;
  sku: string;
  serialNumber: string;
  status: string;  // "AVAILABLE", "SOLD", "RESERVED", "DEFECTIVE"
  categoryId: number;
  categoryName: string;
  categoryDescription: string;
  masterCategoryId: number;
  masterCategoryName: string;
  processorBrand: string;
  processorSeries: string;
  processorModel: string;
  ramSizeGb: number;
  storageType: string;
  storageCapacityGb: number;
  displaySizeInch: number;
  operatingSystem: string;
  color: string;
  purchasePrice: number;
  sellingPrice: number;
  createdAt: string;
  updatedAt: string;
  totalQuantity: number;
  totalAvailableQuantity: number;
  warehouses: ProductWarehouse[];
}

// ─── Mobile (matches real API) ───
export interface Mobile {
  id: number;
  name: string;
  brand: string;
  price: number;
  color: string;
  weightGrams: number;
  launchDate: string;
  categoryId?: number;
  categoryName?: string;
  status?: string;
  // Platform
  os: string;
  osVersion: string;
  chipset: string;
  processNode: string;
  cpu: string;
  cpuCores: number;
  cpuSpeedGhz: number;
  gpu: string;
  // Display — field names match the API payload
  sizeInch: number;
  resolution: string;
  displayType: string;
  refreshRate: number;
  brightnessNits: number;
  protection: string;
  hdr: string;
  notchType: string;
  ppi: number;
  // Memory
  ramGb: number;
  ramType: string;
  storageGb: number;
  storageType: string;
  expandable: boolean;
  virtualRamGb: number;
  // Battery
  capacityMah: number;
  chargingWired: string;
  chargingWireless: string;
  chargingReverse: string;
  batteryType: string;
  usbType: string;
  // Camera
  rearMainMp: number;
  rearUltrawideMp: number;
  rearTelephotoMp: number;
  frontMp: number;
  ois: boolean;
  videoMax: string;
  stabilization: string;
  // Connectivity
  network5g: boolean;
  wifi: string;
  bluetooth: string;
  nfc: boolean;
  infrared: boolean;
  simType: string;
  // Features
  fingerprintType: string;
  waterResistance: string;
  audioJack: boolean;
  speaker: string;
  gameMode: boolean;
  // Warehouse association
  totalQuantity?: number;
  totalAvailableQuantity?: number;
  warehouses?: ProductWarehouse[];
}

// ─── List Responses ───
export interface ProductListResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
