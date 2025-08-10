import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CustomPage() {
  const [bundles, setBundles] = useState([]);
  const { setOpen } = useCart();
  useEffect(() => { axios.get(`${API}/api/bundles`).then((r)=>setBundles(r.data)); }, []);
  return (
    <div className="container-padded py-10">
      <h1 className="text-3xl font-bold">Create Your Custom Package</h1>
      <p className="opacity-70">Start from scratch or with a recommended bundle.</p>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <div className="card p-6">
          <div className="font-semibold">Start Empty</div>
          <p className="opacity-70">Browse categories and add exactly what your child needs.</p>
          <button className="btn-primary mt-4" onClick={() => setOpen(true)}>Open Cart</button>
        </div>
        {bundles.map((b) => (
          <div key={b.id} className="card p-6">
            <div className="font-semibold">{b.name}</div>
            <div className="text-sm opacity-70">{b.description}</div>
            <a className="btn-secondary mt-4 inline-block" href="/builder">Customize</a>
          </div>
        ))}
      </div>
    </div>
  );
}


