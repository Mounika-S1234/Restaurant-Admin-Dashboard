import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useDebounce } from '../hooks/useDebounce';

export default function MenuManagement(){
  const [query, setQuery] = useState('');
  const debounced = useDebounce(query, 300);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    if (!debounced) { setItems([]); return; }
    setLoading(true);
    axios.get(`/api/menu/search?q=${encodeURIComponent(debounced)}`)
      .then(res => { if(mounted) setItems(res.data); })
      .catch(console.error)
      .finally(() => { if(mounted) setLoading(false) });
    return () => { mounted = false }
  }, [debounced]);

  const toggle = async (id) => {
    const prev = [...items];
    const idx = items.findIndex(i => i._id === id);
    if (idx === -1) return;
    const newItems = items.map(i => i._id === id ? { ...i, isAvailable: !i.isAvailable } : i);
    setItems(newItems); // optimistic
    try {
      await axios.patch(`/api/menu/${id}/availability`, { isAvailable: newItems[idx].isAvailable });
    } catch (err) {
      setItems(prev);
      alert('Failed to update availability');
    }
  };

  return (
    <div>
      <h1>Menu Management</h1>
      <input placeholder="Search menu..." value={query} onChange={e=>setQuery(e.target.value)} />
      {loading && <div>Searching...</div>}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:12,marginTop:12}}>
        {items.map(it => (
          <div key={it._id} style={{border:'1px solid #ddd',padding:10,borderRadius:6}}>
            <h3>{it.name}</h3>
            <div>{it.category} - ${it.price}</div>
            <div>Prep: {it.preparationTime} min</div>
            <div>Available: {it.isAvailable ? 'Yes' : 'No'}</div>
            <button onClick={() => toggle(it._id)}>{it.isAvailable ? 'Disable' : 'Enable'}</button>
          </div>
        ))}
      </div>
    </div>
  )
}
