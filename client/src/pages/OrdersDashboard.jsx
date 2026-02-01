import React, { useState } from 'react';
import { ClipboardList, CheckCircle } from 'lucide-react';

const sampleOrders = [
  { _id: '1', orderNumber: '1001', customerName: 'Alice', totalAmount: 25, status: 'Pending' },
  { _id: '2', orderNumber: '1002', customerName: 'Bob', totalAmount: 40, status: 'Preparing' },
  { _id: '3', orderNumber: '1003', customerName: 'Charlie', totalAmount: 15, status: 'Ready' },
  { _id: '4', orderNumber: '1004', customerName: 'David', totalAmount: 30, status: 'Delivered' },
  { _id: '5', orderNumber: '1005', customerName: 'Eve', totalAmount: 20, status: 'Cancelled' },
];

export default function OrdersDashboard() {
  const [data, setData] = useState({ data: sampleOrders });

  const handleStatusChange = (id, newStatus) => {
    setData({
      data: data.data.map(o => o._id === id ? { ...o, status: newStatus } : o)
    });
  };

  const liveOrders = data.data.filter(o => ['Pending', 'Preparing', 'Ready'].includes(o.status));
  const historyOrders = data.data.filter(o => ['Delivered', 'Cancelled'].includes(o.status));

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <header>
        <h2 className="text-3xl font-extrabold text-slate-900">Orders Management</h2>
        <p className="text-slate-500">Track and update real-time order status.</p>
      </header>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <ClipboardList className="text-orange-500" size={24} />
          <h3 className="text-xl font-bold text-slate-800">Live Kitchen Queue ({liveOrders.length})</h3>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <OrderTable orders={liveOrders} onStatusChange={handleStatusChange} />
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle className="text-green-600" size={24} />
          <h3 className="text-xl font-bold text-slate-800">Recent History</h3>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden opacity-80">
          <OrderTable orders={historyOrders} onStatusChange={handleStatusChange} />
        </div>
      </section>
    </div>
  );
}

function OrderTable({ orders, onStatusChange }) {
  if (!orders.length) return <p className="p-10 text-center text-slate-400">No orders found.</p>;

  return (
    <table className="w-full text-left">
      <thead className="bg-slate-50">
        <tr>
          <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Order #</th>
          <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Customer</th>
          <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Total</th>
          <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
          <th className="p-4 text-xs font-semibold text-slate-500 uppercase">Action</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {orders.map(order => (
          <tr key={order._id}>
            <td className="p-4 font-mono">{order.orderNumber}</td>
            <td className="p-4 font-medium">{order.customerName}</td>
            <td className="p-4 font-bold">${order.totalAmount}</td>
            <td className="p-4">{order.status}</td>
            <td className="p-4">
              <select 
                value={order.status} 
                onChange={(e) => onStatusChange(order._id, e.target.value)}
                className="text-sm border rounded p-1"
              >
                <option value="Pending">Pending</option>
                <option value="Preparing">Preparing</option>
                <option value="Ready">Ready</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
