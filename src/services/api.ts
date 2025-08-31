import { User, UserUpdateData, ChangePasswordData } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

class ApiService {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('authToken');
  }

  private getHeaders() {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    return headers;
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('authToken', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('authToken');
  }

  async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const config: RequestInit = {
      headers: this.getHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth methods
  async login(email: string, password: string) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (response.token) {
      this.setToken(response.token);
    }
    
    return response;
  }

  async register(userData: any) {
    const response = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    if (response.token) {
      this.setToken(response.token);
    }
    
    return response;
  }

  async getCurrentUser() {
    return this.request('/auth/me');
  }

  // Dashboard methods
  async getDashboardStats() {
    return this.request('/dashboard/stats');
  }

  async getRecentActivity() {
    return this.request('/dashboard/recent-activity');
  }

  async getRevenueChart() {
    return this.request('/dashboard/revenue-chart');
  }

  // Property methods
  async getProperties() {
    return this.request('/properties');
  }

  async getProperty(id: string) {
    return this.request(`/properties/${id}`);
  }

  async createProperty(propertyData: any) {
    return this.request('/properties', {
      method: 'POST',
      body: JSON.stringify(propertyData),
    });
  }

  async updateProperty(id: string, propertyData: any) {
    return this.request(`/properties/${id}`, {
      method: 'PUT',
      body: JSON.stringify(propertyData),
    });
  }

  async deleteProperty(id: string) {
    return this.request(`/properties/${id}`, {
      method: 'DELETE',
    });
  }

  async getPropertyUnits(id: string) {
    return this.request(`/properties/${id}/units`);
  }

  // Tenant methods
  async getTenants() {
    return this.request('/tenants');
  }

  async getTenant(id: string) {
    return this.request(`/tenants/${id}`);
  }

  async createTenant(tenantData: any) {
    return this.request('/tenants', {
      method: 'POST',
      body: JSON.stringify(tenantData),
    });
  }

  async updateTenant(id: string, tenantData: any) {
    return this.request(`/tenants/${id}`, {
      method: 'PUT',
      body: JSON.stringify(tenantData),
    });
  }

  async deleteTenant(id: string) {
    return this.request(`/tenants/${id}`, {
      method: 'DELETE',
    });
  }

  // Payment methods
  async getPayments(filters?: any) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/payments${queryParams ? `?${queryParams}` : ''}`);
  }

  async createPayment(paymentData: any) {
    return this.request('/payments', {
      method: 'POST',
      body: JSON.stringify(paymentData),
    });
  }

  async updatePayment(id: string, paymentData: any) {
    return this.request(`/payments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(paymentData),
    });
  }

  async markPaymentAsPaid(id: string, paymentDetails?: any) {
    return this.request(`/payments/${id}/mark-paid`, {
      method: 'PATCH',
      body: JSON.stringify(paymentDetails || {}),
    });
  }

  async generateMonthlyPayments(month: number, year: number) {
    return this.request('/payments/generate-monthly', {
      method: 'POST',
      body: JSON.stringify({ month, year }),
    });
  }

  // Maintenance methods
  async getMaintenanceRequests(filters?: any) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/maintenance${queryParams ? `?${queryParams}` : ''}`);
  }

  async createMaintenanceRequest(requestData: any) {
    return this.request('/maintenance', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
  }

  async updateMaintenanceRequest(id: string, requestData: any) {
    return this.request(`/maintenance/${id}`, {
      method: 'PUT',
      body: JSON.stringify(requestData),
    });
  }

  async addMaintenanceNote(id: string, content: string, createdBy?: string) {
    return this.request(`/maintenance/${id}/notes`, {
      method: 'POST',
      body: JSON.stringify({ content, createdBy }),
    });
  }

  async deleteMaintenanceRequest(id: string) {
    return this.request(`/maintenance/${id}`, {
      method: 'DELETE',
    });
  }

  // Document methods
  async getDocuments(filters?: any) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/documents${queryParams ? `?${queryParams}` : ''}`);
  }

  async uploadDocument(formData: FormData) {
    const url = `${API_BASE_URL}/documents/upload`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  }

  async deleteDocument(id: string) {
    return this.request(`/documents/${id}`, {
      method: 'DELETE',
    });
  }

  // User management methods
  async getUsers() {
    return this.request('/users');
  }

  async getUser(id: string) {
    return this.request(`/users/${id}`);
  }

  async updateUser(id: string, userData: UserUpdateData) {
    return this.request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async deleteUser(id: string) {
    return this.request(`/users/${id}`, {
      method: 'DELETE',
    });
  }

  async changeUserPassword(id: string, passwordData: ChangePasswordData) {
    return this.request(`/users/${id}/change-password`, {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
  }
}

export const apiService = new ApiService();
