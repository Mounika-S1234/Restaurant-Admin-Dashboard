import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import MenuManagement from './pages/MenuManagement';
import OrdersDashboard from './pages/OrdersDashboard';
import TopSellers from './pages/TopSellers';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex bg-gray-50 min-h-screen font-sans">
        <nav className="w-64 bg-slate-900 text-white p-6 shadow-xl min-h-screen">
          <h1 className="text-2xl font-bold mb-10 text-orange-500">Eatoes Admin</h1>
          <ul className="space-y-4">
            <li>
              <Link to="/" className="block p-2 hover:bg-slate-800 rounded transition font-medium">
                Menu Management
              </Link>
            </li>
            <li>
              <Link to="/orders" className="block p-2 hover:bg-slate-800 rounded transition font-medium">
                Orders Dashboard
              </Link>
            </li>
            <li>
              <Link to="/top-sellers" className="block p-2 hover:bg-slate-800 rounded transition font-medium">
                Top Sellers
              </Link>
            </li>
          </ul>
        </nav>

        <main className="flex-1 overflow-y-auto bg-gray-50">
          <Routes>
            <Route path="/" element={<MenuManagement />} />
            <Route path="/orders" element={<OrdersDashboard />} />
            <Route path="/top-sellers" element={<TopSellers />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
