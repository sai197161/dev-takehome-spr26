import React from 'react';
import Dropdown from '@/components/atoms/Dropdown';

interface Request {
  _id: string;
  requestorName: string;
  itemRequested: string;
  createdDate: string;
  lastEditedDate?: string;
  status: 'pending' | 'completed' | 'approved' | 'rejected';
}

interface RequestsTableProps {
  requests: Request[];
  onStatusChange: (id: string, status: string) => void;
}

const statusOptions = [
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'completed', label: 'Completed' },
];

export default function RequestsTable({ requests, onStatusChange }: RequestsTableProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="overflow-x-auto">
      {/* Desktop Table */}
      <table className="hidden md:table min-w-full bg-white border border-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Requestor Name
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Item Requested
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created Date
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Last Edited
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {requests.map((request) => (
            <tr key={request._id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {request.requestorName}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {request.itemRequested}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDate(request.createdDate)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {request.lastEditedDate ? formatDate(request.lastEditedDate) : formatDate(request.createdDate)}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <Dropdown
                  value={request.status}
                  options={statusOptions}
                  onChange={(newStatus) => onStatusChange(request._id, newStatus)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {requests.map((request) => (
          <div key={request._id} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
            <div className="space-y-2">
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Requestor</span>
                <p className="text-sm text-gray-900">{request.requestorName}</p>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Item</span>
                <p className="text-sm text-gray-900">{request.itemRequested}</p>
              </div>
              <div className="flex justify-between">
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Created</span>
                  <p className="text-sm text-gray-500">{formatDate(request.createdDate)}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-gray-500 uppercase">Last Edited</span>
                  <p className="text-sm text-gray-500">
                    {request.lastEditedDate ? formatDate(request.lastEditedDate) : formatDate(request.createdDate)}
                  </p>
                </div>
              </div>
              <div>
                <span className="text-xs font-medium text-gray-500 uppercase">Status</span>
                <div className="mt-1">
                  <Dropdown
                    value={request.status}
                    options={statusOptions}
                    onChange={(newStatus) => onStatusChange(request._id, newStatus)}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}