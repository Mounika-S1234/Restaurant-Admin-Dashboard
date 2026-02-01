import React from 'react';

const sampleTopSellers = [
  { menuItemId: '1', name: 'Margherita Pizza', totalQty: 50 },
  { menuItemId: '2', name: 'Grilled Chicken', totalQty: 45 },
  { menuItemId: '3', name: 'Chocolate Cake', totalQty: 40 },
  { menuItemId: '4', name: 'Caesar Salad', totalQty: 35 },
  { menuItemId: '5', name: 'Lemonade', totalQty: 30 },
];

export default function TopSellers() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Top 5 Sellers</h1>
      <div className="bg-white p-4 rounded-lg shadow max-w-md">
        {sampleTopSellers.map((item, index) => (
          <div key={item.menuItemId} className="flex justify-between py-2 border-b last:border-0">
            <span>{index + 1}. <strong>{item.name}</strong></span>
            <span className="text-orange-600 font-bold">{item.totalQty} sold</span>
          </div>
        ))}
      </div>
    </div>
  );
}
