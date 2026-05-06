// ─── Inventory Item (flat join of inventory + warehouse + product) ───
export interface InventoryItem {
  // Inventory
  inventoryId: number;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  reorderLevel: number;
  lastUpdated: string;

  // Warehouse
  warehouseName: string;
  warehouseCode: string;
  city: string;
  country: string;
  address: string;
  pincode: string;
  location: string;
  capacity: number;
  capacityUsage: number;
  managerName: string;
  warehouseStatus: string;
  isActive: boolean;
  latitude: string;
  longitude: string;
  warehouseDescription: string;

  // Category
  masterCategoryId: number;
  masterCategoryName: string;
  laptopCategoryId: number;
  laptopCategoryName: string;
  laptopCategoryDescription: string;

  // Product
  productId: number;
  productName: string;
  brand: string;
  model: string;
  sku: string;
  serialNumber: string;
  productStatus: string;
  color: string;
  weightKg: number;
  purchasePrice: number;
  sellingPrice: number;
  purchaseDate: string;
  warrantyExpiry: string;

  // Processor
  operatingSystem: string;
  processorBrand: string;
  processorSeries: string;
  processorModel: string;
  processorGeneration: string;
  processorCores: number;
  processorThreads: number;
  processorBaseClockGhz: number;
  processorMaxClockGhz: number;
  processorCacheMb: number;

  // Memory & Storage
  ramSizeGb: number;
  ramType: string;
  ramSpeedMhz: number;
  ramSlotsTotal: number;
  ramSlotsUsed: number;
  ramExpandableUptoGb: number;
  storageType: string;
  storageCapacityGb: number;
  storageInterface: string;
  secondaryStorageType: string | null;
  secondaryStorageCapacityGb: number | null;

  // GPU
  gpuType: string;
  gpuBrand: string;
  gpuSeries: string;
  gpuModel: string;
  gpuVramGb: number;
  gpuBaseClockMhz: number | null;

  // Display
  displaySizeInch: number;
  displayResolution: string;
  displayPanelType: string;
  displayRefreshRateHz: number;

  // Battery
  batteryCapacityWh: number;
  batteryBackupHours: string;

  // Connectivity
  wifiVersion: string;
  bluetoothVersion: string;
  ports: string;

  createdAt: string;
  updatedAt: string;
}

// ─── List Response ───
export interface InventoryListResponse {
  data: InventoryItem[];
  total: number;
  page: number;
  pageSize: number;
}
