import React from 'react';
import { useState, useEffect } from 'react';
import { Building, Users, DollarSign, Wrench, AlertCircle, TrendingUp } from 'lucide-react';
import { StatsCard } from './StatsCard';
import { RevenueChart } from './RevenueChart';
import { apiService } from '../../services/api';
import { DashboardStats } from '../../types';

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentActivity, setRecentActivity] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsData, activityData] = await Promise.all([
          apiService.getDashboardStats(),
          apiService.getRecentActivity()
        ]);
        
        setStats(statsData);
        setRecentActivity(activityData);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center py-8">
        <p className="text-slate-600">Failed to load dashboard data</p>
      </div>
    );
  }

  const recentMaintenance = recentActivity?.recentMaintenance || [];
  const overduePayments = recentActivity?.recentPayments?.filter((p: any) => p.status === 'overdue') || [];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Properties"
          value={stats?.totalProperties || 0}
          change="+2 this month"
          changeType="positive"
          icon={Building}
          iconColor="bg-blue-600"
        />
        <StatsCard
          title="Total Units"
          value={stats?.totalUnits || 0}
          change={`${stats?.occupancyRate || 0}% occupied`}
          changeType="positive"
          icon={Users}
          iconColor="bg-emerald-600"
        />
        <StatsCard
          title="Monthly Revenue"
          value={`$${stats?.monthlyRevenue?.toLocaleString() || '0'}`}
          change="+8.2% from last month"
          changeType="positive"
          icon={DollarSign}
          iconColor="bg-amber-600"
        />
        <StatsCard
          title="Pending Maintenance"
          value={stats?.pendingMaintenance || 0}
          change="2 urgent requests"
          changeType="negative"
          icon={Wrench}
          iconColor="bg-red-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <RevenueChart />
        
        {/* Recent Maintenance */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Maintenance Requests</h3>
          <div className="space-y-3">
            {recentMaintenance.map((request) => (
              <div key={request._id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">{request.title}</p>
                  <p className="text-sm text-slate-600">Unit {request.unitId?.unitNumber} • {request.priority} priority</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  request.status === 'open' ? 'bg-yellow-100 text-yellow-800' :
                  request.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-emerald-100 text-emerald-800'
                }`}>
                  {request.status.replace('-', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <h3 className="text-lg font-semibold text-slate-900">Overdue Payments</h3>
          </div>
          <div className="space-y-3">
            {overduePayments.map((payment) => (
              <div key={payment._id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
                <div>
                  <p className="font-medium text-slate-900">{payment.tenantId?.firstName} {payment.tenantId?.lastName}</p>
                  <p className="text-sm text-slate-600">{payment.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-red-600">${payment.amount}</p>
                  <p className="text-xs text-slate-500">Due: {new Date(payment.dueDate).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="h-5 w-5 text-emerald-600" />
            <h3 className="text-lg font-semibold text-slate-900">Quick Actions</h3>
          </div>
          <div className="space-y-3">
            <button className="w-full p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors">
              <p className="font-medium text-blue-900">Add New Property</p>
              <p className="text-sm text-blue-700">Register a new building</p>
            </button>
            <button className="w-full p-3 text-left bg-emerald-50 hover:bg-emerald-100 rounded-lg border border-emerald-200 transition-colors">
              <p className="font-medium text-emerald-900">Process Rent Collection</p>
              <p className="text-sm text-emerald-700">Collect monthly payments</p>
            </button>
            <button className="w-full p-3 text-left bg-amber-50 hover:bg-amber-100 rounded-lg border border-amber-200 transition-colors">
              <p className="font-medium text-amber-900">Generate Report</p>
              <p className="text-sm text-amber-700">Monthly financial summary</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}