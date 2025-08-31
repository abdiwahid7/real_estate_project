export interface Property {
  _id: string;
  name: string;
  address: string;
  type: 'apartment' | 'house' | 'commercial' | 'condo';
  totalUnits: number;
  occupiedUnits: number;
  monthlyRevenue: number;
  imageUrl: string;
  createdAt: string;
  owner?: string;
  description?: string;
}

export interface Unit {
  _id: string;
  propertyId: string;
  unitNumber: string;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  rentAmount: number;
  isOccupied: boolean;
  leaseStart?: string;
  leaseEnd?: string;
  currentTenant?: string;
}

export interface Tenant {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  unitId: any;
  propertyId: any;
  leaseStart: string;
  leaseEnd: string;
  rentAmount: number;
  depositAmount: number;
  status: 'active' | 'pending' | 'terminated';
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
}

export interface Payment {
  _id: string;
  tenantId: any;
  propertyId: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
  type: 'rent' | 'deposit' | 'fee' | 'utility';
  description: string;
  paymentMethod?: string;
  transactionId?: string;
}

export interface MaintenanceRequest {
  _id: string;
  tenantId: any;
  propertyId: any;
  unitId: any;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  estimatedCost?: number;
  actualCost?: number;
  completedDate?: string;
}

export interface User {
  id: string;
  _id?: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
  phone?: string;
  isActive: boolean;
  lastLogin?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserUpdateData {
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: 'admin' | 'manager' | 'staff';
  phone?: string;
  isActive?: boolean;
}

export interface ChangePasswordData {
  currentPassword?: string;
  newPassword: string;
}

export interface DashboardStats {
  totalProperties: number;
  totalUnits: number;
  occupancyRate: number;
  monthlyRevenue: number;
  pendingMaintenance: number;
  overduePayments: number;
}
