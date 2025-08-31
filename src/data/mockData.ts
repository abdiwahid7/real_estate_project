import { Property, Unit, Tenant, Payment, MaintenanceRequest, DashboardStats } from '../types';

export const mockProperties: Property[] = [
  {
    id: '1',
    name: 'Sunset Apartments',
    address: '123 Main St, Downtown',
    type: 'apartment',
    totalUnits: 24,
    occupiedUnits: 22,
    monthlyRevenue: 48000,
    imageUrl: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Oak Hill Residences',
    address: '456 Oak Ave, Westside',
    type: 'condo',
    totalUnits: 18,
    occupiedUnits: 16,
    monthlyRevenue: 52000,
    imageUrl: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg',
    createdAt: '2024-02-01'
  },
  {
    id: '3',
    name: 'Commerce Plaza',
    address: '789 Business Blvd, Financial District',
    type: 'commercial',
    totalUnits: 12,
    occupiedUnits: 10,
    monthlyRevenue: 85000,
    imageUrl: 'https://images.pexels.com/photos/2047905/pexels-photo-2047905.jpeg',
    createdAt: '2024-01-10'
  }
];

export const mockUnits: Unit[] = [
  {
    id: '1',
    propertyId: '1',
    unitNumber: '101',
    bedrooms: 2,
    bathrooms: 1,
    squareFeet: 850,
    rentAmount: 2200,
    isOccupied: true,
    leaseStart: '2024-01-01',
    leaseEnd: '2024-12-31'
  },
  {
    id: '2',
    propertyId: '1',
    unitNumber: '102',
    bedrooms: 1,
    bathrooms: 1,
    squareFeet: 650,
    rentAmount: 1800,
    isOccupied: true,
    leaseStart: '2024-02-01',
    leaseEnd: '2025-01-31'
  },
  {
    id: '3',
    propertyId: '1',
    unitNumber: '103',
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1200,
    rentAmount: 2800,
    isOccupied: false
  }
];

export const mockTenants: Tenant[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@email.com',
    phone: '(555) 123-4567',
    unitId: '1',
    propertyId: '1',
    leaseStart: '2024-01-01',
    leaseEnd: '2024-12-31',
    rentAmount: 2200,
    depositAmount: 2200,
    status: 'active',
    emergencyContact: {
      name: 'Jane Smith',
      phone: '(555) 987-6543',
      relationship: 'Spouse'
    }
  },
  {
    id: '2',
    firstName: 'Emily',
    lastName: 'Johnson',
    email: 'emily.johnson@email.com',
    phone: '(555) 234-5678',
    unitId: '2',
    propertyId: '1',
    leaseStart: '2024-02-01',
    leaseEnd: '2025-01-31',
    rentAmount: 1800,
    depositAmount: 1800,
    status: 'active',
    emergencyContact: {
      name: 'Robert Johnson',
      phone: '(555) 876-5432',
      relationship: 'Father'
    }
  }
];

export const mockPayments: Payment[] = [
  {
    id: '1',
    tenantId: '1',
    amount: 2200,
    dueDate: '2025-01-01',
    paidDate: '2024-12-30',
    status: 'paid',
    type: 'rent',
    description: 'January 2025 Rent'
  },
  {
    id: '2',
    tenantId: '2',
    amount: 1800,
    dueDate: '2025-01-01',
    status: 'pending',
    type: 'rent',
    description: 'January 2025 Rent'
  },
  {
    id: '3',
    tenantId: '1',
    amount: 150,
    dueDate: '2024-12-15',
    status: 'overdue',
    type: 'utility',
    description: 'December Utilities'
  }
];

export const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: '1',
    tenantId: '1',
    propertyId: '1',
    unitId: '1',
    title: 'Leaky Kitchen Faucet',
    description: 'The kitchen faucet has been dripping constantly for the past week.',
    priority: 'medium',
    status: 'open',
    createdAt: '2024-12-28',
    updatedAt: '2024-12-28',
    estimatedCost: 150
  },
  {
    id: '2',
    tenantId: '2',
    propertyId: '1',
    unitId: '2',
    title: 'Heating System Issue',
    description: 'Heating not working properly in the living room.',
    priority: 'high',
    status: 'in-progress',
    createdAt: '2024-12-25',
    updatedAt: '2024-12-27',
    assignedTo: 'Mike Wilson',
    estimatedCost: 300
  }
];

export const mockDashboardStats: DashboardStats = {
  totalProperties: 3,
  totalUnits: 54,
  occupancyRate: 88.9,
  monthlyRevenue: 185000,
  pendingMaintenance: 5,
  overduePayments: 2
};