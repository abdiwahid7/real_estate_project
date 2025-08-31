import React from 'react';
import { FileText, Download, Eye, Upload, Calendar } from 'lucide-react';

const mockDocuments = [
  {
    id: '1',
    name: 'Lease Agreement - John Smith',
    type: 'lease',
    uploadDate: '2024-01-15',
    size: '245 KB',
    tenantName: 'John Smith'
  },
  {
    id: '2',
    name: 'Property Insurance - Sunset Apartments',
    type: 'insurance',
    uploadDate: '2024-01-10',
    size: '1.2 MB',
    tenantName: null
  },
  {
    id: '3',
    name: 'Inspection Report - Unit 102',
    type: 'inspection',
    uploadDate: '2024-02-01',
    size: '890 KB',
    tenantName: 'Emily Johnson'
  },
  {
    id: '4',
    name: 'Tax Documents 2024',
    type: 'tax',
    uploadDate: '2024-01-05',
    size: '567 KB',
    tenantName: null
  }
];

export function DocumentList() {
  const getDocumentIcon = (type: string) => {
    const iconClass = "h-5 w-5";
    switch (type) {
      case 'lease': return <FileText className={`${iconClass} text-blue-600`} />;
      case 'insurance': return <FileText className={`${iconClass} text-emerald-600`} />;
      case 'inspection': return <FileText className={`${iconClass} text-amber-600`} />;
      case 'tax': return <FileText className={`${iconClass} text-purple-600`} />;
      default: return <FileText className={`${iconClass} text-slate-600`} />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'lease': return 'bg-blue-100 text-blue-800';
      case 'insurance': return 'bg-emerald-100 text-emerald-800';
      case 'inspection': return 'bg-amber-100 text-amber-800';
      case 'tax': return 'bg-purple-100 text-purple-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">Documents</h3>
          <p className="text-slate-600">Manage leases, contracts, and important documents</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Upload className="h-4 w-4" />
          <span>Upload Document</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Document</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Type</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Related To</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Upload Date</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Size</th>
                <th className="text-left px-6 py-4 text-sm font-medium text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {mockDocuments.map((document) => (
                <tr key={document.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      {getDocumentIcon(document.type)}
                      <span className="font-medium text-slate-900">{document.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(document.type)}`}>
                      {document.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-700">{document.tenantName || '—'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4 text-slate-500" />
                      <span className="text-slate-700">{document.uploadDate}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-slate-700">{document.size}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="p-1 text-slate-600 hover:text-blue-600 transition-colors">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-slate-600 hover:text-emerald-600 transition-colors">
                        <Download className="h-4 w-4" />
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