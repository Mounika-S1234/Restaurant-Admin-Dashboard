import React from 'react';
import { useFetch } from '../hooks/useFetch';

export default function TopSellers(){
  const { data, loading, error } = useFetch('/api/analytics/top-sellers');

  if (loading) return <div>Loading top sellers...</div>;
  if (error) return <div>Error loading analytics</div>;

  return (
    <div>
      <h1>Top 5 Sellers</h1>
      <ol>
        {data && data.map(item => (
          <li key={item._id}>
            <strong>{item.details?.name || item._id}</strong> — {item.totalQty} sold
          </li>
        ))}
      </ol>
    </div>
  );
}
