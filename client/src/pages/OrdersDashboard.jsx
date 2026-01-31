import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function OrdersDashboard(){
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');

  useEffect(()=>{
    axios.get(`/api/orders?page=${page}&limit=10${status?`&status=${status}`:''}`)
      .then(res => setOrders(res.data.data || []))
      .catch(console.error);
  },[page, status]);

  const updateStatus = async (id, s) => {
    try {
      await axios.patch(`/api/orders/${id}/status`, { status: s });
      setOrders(orders.map(o => o._id === id ? { ...o, status: s } : o));
    } catch (err) { alert('Failed to update'); }
  }

  return (
    <div>
      <h1>Orders</h1>
      <div>
        <label>Status: </label>
        <select value={status} onChange={e=>setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Preparing">Preparing</option>
          <option value="Ready">Ready</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
      <table style={{width:'100%',marginTop:12,borderCollapse:'collapse'}}>
        <thead>
          <tr><th>Order #</th><th>Customer</th><th>Total</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o._id} style={{borderTop:'1px solid #eee'}}>
              <td>{o.orderNumber}</td>
              <td>{o.customerName}</td>
              <td>${o.totalAmount}</td>
              <td>{o.status}</td>
              <td>
                <select value={o.status} onChange={e=>updateStatus(o._id,e.target.value)}>
                  <option>Pending</option>
                  <option>Preparing</option>
                  <option>Ready</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{marginTop:12}}>
        <button onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
        <span style={{margin:'0 8px'}}>Page {page}</span>
        <button onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>
    </div>
  )
}
