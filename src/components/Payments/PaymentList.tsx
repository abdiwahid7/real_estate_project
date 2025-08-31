import React, { useState } from 'react';
import { useEffect } from 'react';
import { Plus, DollarSign, Calendar, AlertCircle, CheckCircle, Clock, Edit } from 'lucide-react';
import { apiService } from '../../services/api';
import { Payment } from '../../types';

export function PaymentList() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [filter, setFilter] = useState<'all' | 'paid' | 'pending' | 'overdue'>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchPayments();
  }, [filter]);

  const fetchPayments = async () => {
    try {
      const filters = filter === 'all' ? {} : { status: filter };
      const data = await apiService.getPayments(filters);
      setPayments(data);
    } catch (error) {
      console.error('Failed to fetch payments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getTenantName = (tenantId: string) => {
    // This will be handled by populated data from the API
    return 'Loading...';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return <CheckCircle className="h-4 w-4 text-emerald-600" />;
      case 'pending': return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'overdue': return <AlertCircle className="h-4 w-4 text-red-600" />;
      default: return null;
    }
  };

  const markAsPaid = async (paymentId: string) => {
    try {
      const updatedPayment = await apiService.markPaymentAsPaid(paymentId);
      setPayments(payments.map(payment => 
        payment._id === paymentId ? updatedPayment : payment
      ));
    } catch (error) {
      console.error('Failed to mark payment as paid:', error);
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
          <h3 className="text-xl font-semibold text-slate-900">Payments</h3>
          <p className="text-slate-600">Track rent payments and financial transactions</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="h-4 w-4" />
          <span>Record Payment</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-1">
        <div className="flex space-x-1">
          {['all', 'paid', 'pending', 'overdue'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === status
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Tenant</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Amount</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Due Date</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Paid Date</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Type</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {payments.map((payment) => (
                <tr key={payment._id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-900">
                      {payment.tenantId?.firstName} {payment.tenantId?.lastName}
                    </p>
                    <p className="text-sm text-slate-600">{payment.description}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-4 w-4 text-slate-500" />
                      <span className="font-medium text-slate-900">${payment.amount.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-slate-500" />
                      <span className="text-slate-700">{new Date(payment.dueDate).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-700">
                      {payment.paidDate ? new Date(payment.paidDate).toLocaleDateString() : '—'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      payment.type === 'rent' ? 'bg-blue-100 text-blue-800' :
                      payment.type === 'deposit' ? 'bg-emerald-100 text-emerald-800' :
                      payment.type === 'fee' ? 'bg-amber-100 text-amber-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {payment.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(payment.status)}
                      <span className={`text-sm font-medium ${
                        payment.status === 'paid' ? 'text-emerald-600' :
                        payment.status === 'pending' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {payment.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      {payment.status !== 'paid' && (
                        <button 
                          onClick={() => markAsPaid(payment._id)}
                          className="px-3 py-1 text-xs bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-lg transition-colors"
                        >
                          Mark Paid
                        </button>
                      )}
                      <button className="p-1 text-slate-600 hover:text-blue-600 transition-colors">
                        <Edit className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}