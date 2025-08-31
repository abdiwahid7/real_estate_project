import React, { useState } from 'react';
import { useEffect } from 'react';
import { Plus, AlertCircle, User, Calendar, DollarSign, Edit, Trash2 } from 'lucide-react';
import { apiService } from '../../services/api';
import { MaintenanceRequest } from '../../types';

export function MaintenanceList() {
  const [requests, setRequests] = useState<MaintenanceRequest[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const data = await apiService.getMaintenanceRequests();
      setRequests(data);
    } catch (error) {
      console.error('Failed to fetch maintenance requests:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getTenantName = (tenantId: string) => {
    // This will be handled by populated data from the API
    return 'Loading...';
  };

  const getPropertyName = (propertyId: string) => {
    // This will be handled by populated data from the API
    return 'Loading...';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-red-100 text-red-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-emerald-100 text-emerald-800';
      case 'cancelled': return 'bg-slate-100 text-slate-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  const updateStatus = async (id: string, newStatus: MaintenanceRequest['status']) => {
    try {
      const updatedRequest = await apiService.updateMaintenanceRequest(id, { status: newStatus });
      setRequests(requests.map(request => 
        request._id === id ? updatedRequest : request
      ));
    } catch (error) {
      console.error('Failed to update maintenance request:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Maintenance Requests</h3>
          <p className="text-slate-600">Track and manage property maintenance</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Request</span>
        </button>
      </div>

      <div className="grid gap-6">
        {requests.map((request) => (
          <div key={request._id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="text-lg font-semibold text-slate-900">{request.title}</h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(request.priority)}`}>
                    {request.priority} priority
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                    {request.status.replace('-', ' ')}
                  </span>
                </div>
                <p className="text-slate-600 mb-3">{request.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4 text-slate-500" />
                    <span className="text-slate-700">
                      {request.tenantId?.firstName} {request.tenantId?.lastName}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertCircle className="h-4 w-4 text-slate-500" />
                    <span className="text-slate-700">
                      {request.propertyId?.name} - Unit {request.unitId?.unitNumber}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-slate-500" />
                    <span className="text-slate-700">Created: {new Date(request.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
                
                {request.estimatedCost && (
                  <div className="flex items-center space-x-2 mt-2">
                    <DollarSign className="h-4 w-4 text-slate-500" />
                    <span className="text-slate-700">Estimated Cost: ${request.estimatedCost}</span>
                  </div>
                )}
                
                {request.assignedTo && (
                  <div className="mt-2">
                    <span className="text-sm text-slate-600">Assigned to: </span>
                    <span className="text-sm font-medium text-slate-900">{request.assignedTo}</span>
                  </div>
                )}
              </div>
              
              <div className="flex space-x-2">
                <button className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            {request.status !== 'completed' && request.status !== 'cancelled' && (
              <div className="flex space-x-2 pt-4 border-t border-slate-200">
                <button 
                  onClick={() => updateStatus(request._id, 'in-progress')}
                  className="px-3 py-1 text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-colors"
                >
                  Start Work
                </button>
                <button 
                  onClick={() => updateStatus(request._id, 'completed')}
                  className="px-3 py-1 text-xs bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg transition-colors"
                >
                  Mark Complete
                </button>
                <button 
                  onClick={() => updateStatus(request._id, 'cancelled')}
                  className="px-3 py-1 text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">New Maintenance Request</h3>
            <form className="space-y-4">
              <input 
                type="text" 
                placeholder="Request Title"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <textarea 
                placeholder="Description of the issue"
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <div className="grid grid-cols-3 gap-4">
                <select className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                  <option value="">Select Priority</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
                <select className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                  <option value="">Select Property</option>
                  {properties.map(property => (
                    <option key={property._id} value={property._id}>{property.name}</option>
                  ))}
                </select>
                <input 
                  type="text" 
                  placeholder="Unit Number"
                  className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                />
              </div>
              <input 
                type="number" 
                placeholder="Estimated Cost (optional)"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              <div className="flex space-x-3">
                <button 
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-colors"
                >
                  Create Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}