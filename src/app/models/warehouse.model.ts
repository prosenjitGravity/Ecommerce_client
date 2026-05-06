export interface Warehouse {
  id: number;
  name: string;
  code: string;
  location: string;
  address: string;
  pincode: string;
  city: string;
  country: string;
  managerName: string;
  capacity: number;
  capacityUsage: number;
  status: 'active' | 'inactive' | 'maintenance' | string;
  latitude: string;
  longitude: string;
  isActive: boolean;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface WarehouseListResponse {
  data: Warehouse[];
  total: number;
  page: number;
  pageSize: number;
}
