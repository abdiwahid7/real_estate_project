import React, { useState } from 'react';
import { BarChart3, TrendingUp, FileText, Calendar, DollarSign, Download } from 'lucide-react';

export function Reports() {
  const [selectedReport, setSelectedReport] = useState('financial');
  const [dateRange, setDateRange] = useState('month');

  const reportTypes = [
    { id: 'financial', name: 'Financial Summary', icon: DollarSign },
    { id: 'occupancy', name: 'Occupancy Report', icon: BarChart3 },
    { id: 'maintenance', name: 'Maintenance Analysis', icon: FileText },
    { id: 'tenant', name: 'Tenant Analytics', icon: TrendingUp }
  ];

  const mockFinancialData = {
    totalRevenue: 185000,
    totalExpenses: 45000,
    netIncome: 140000,
    occupancyRate: 88.9,
    averageRent: 2420,
    maintenanceCosts: 12500
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Reports & Analytics</h3>
          <p className="text-slate-600">Generate insights and financial reports</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Download className="h-4 w-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Report Type Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-slate-900">Report Configuration</h4>
          <div className="flex items-center space-x-4">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {reportTypes.map((report) => {
            const Icon = report.icon;
            return (
              <button
                key={report.id}
                onClick={() => setSelectedReport(report.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedReport === report.id
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <Icon className={`h-6 w-6 mb-2 ${
                  selectedReport === report.id ? 'text-blue-600' : 'text-slate-600'
                }`} />
                <p className={`text-sm font-medium ${
                  selectedReport === report.id ? 'text-blue-900' : 'text-slate-900'
                }`}>
                  {report.name}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Financial Summary Report */}
      {selectedReport === 'financial' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h4 className="text-lg font-semibold text-slate-900 mb-4">Revenue Overview</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Total Revenue</span>
                <span className="font-bold text-emerald-600">${mockFinancialData.totalRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Total Expenses</span>
                <span className="font-bold text-red-600">${mockFinancialData.totalExpenses.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-slate-200">
                <span className="text-slate-900 font-medium">Net Income</span>
                <span className="font-bold text-blue-600">${mockFinancialData.netIncome.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <h4 className="text-lg font-semibold text-slate-900 mb-4">Key Metrics</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Occupancy Rate</span>
                <span className="font-bold text-emerald-600">{mockFinancialData.occupancyRate}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Average Rent</span>
                <span className="font-bold text-blue-600">${mockFinancialData.averageRent.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Maintenance Costs</span>
                <span className="font-bold text-amber-600">${mockFinancialData.maintenanceCosts.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chart Placeholder for other reports */}
      {selectedReport !== 'financial' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-center h-64 text-slate-500">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto mb-4" />
              <p>Report visualization will be displayed here</p>
              <p className="text-sm">Selected: {reportTypes.find(r => r.id === selectedReport)?.name}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}