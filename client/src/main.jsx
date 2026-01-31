import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import MenuManagement from './pages/MenuManagement'
import OrdersDashboard from './pages/OrdersDashboard'
import TopSellers from './pages/TopSellers'
import './index.css'

function App(){
  return (
    <BrowserRouter>
      <div style={{display:'flex',gap:20,padding:20}}>
        <nav style={{minWidth:200}}>
          <h2>Admin</h2>
          <ul>
            <li><Link to="/">Menu</Link></li>
            <li><Link to="/orders">Orders</Link></li>
            <li><Link to="/top-sellers">Top Sellers</Link></li>
          </ul>
        </nav>
        <main style={{flex:1}}>
          <Routes>
            <Route path="/" element={<MenuManagement/>} />
            <Route path="/orders" element={<OrdersDashboard/>} />
            <Route path="/top-sellers" element={<TopSellers/>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
