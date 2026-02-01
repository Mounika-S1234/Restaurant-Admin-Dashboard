import React, { useState } from 'react';

const sampleMenu = [
  { _id: '1', name: 'Margherita Pizza', isAvailable: true },
  { _id: '2', name: 'Caesar Salad', isAvailable: false },
  { _id: '3', name: 'Grilled Chicken', isAvailable: true },
  { _id: '4', name: 'Chocolate Cake', isAvailable: true },
  { _id: '5', name: 'Lemonade', isAvailable: false },
];

export default function MenuManagement() {
  const [menu, setMenu] = useState(sampleMenu);

  const toggleAvailability = (id) => {
    setMenu(menu.map(item => 
      item._id === id ? { ...item, isAvailable: !item.isAvailable } : item
    ));
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
      {menu.map(item => (
        <div key={item._id} className="p-4 border rounded shadow">
          <h3 className="font-bold text-lg">{item.name}</h3>
          <button 
            onClick={() => toggleAvailability(item._id)}
            className={`mt-2 px-4 py-2 rounded text-white ${
              item.isAvailable ? 'bg-green-500' : 'bg-red-500'
            }`}
          >
            {item.isAvailable ? 'Available' : 'Out of Stock'}
          </button>
        </div>
      ))}
    </div>
  );
}
