import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext.jsx';
import ProductCard from '../components/ProductCard.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Builder() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [cat, setCat] = useState('all');
  const [price, setPrice] = useState('all');
  const [color, setColor] = useState('all');
  const [model, setModel] = useState('all');
  const { state } = useCart();

  useEffect(() => {
    axios.get(`${API}/api/products/categories`).then((r) => setCategories(r.data));
    axios.get(`${API}/api/products/all`).then((r) => setProducts(r.data));
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => (
      (cat==='all' || p.category===cat) &&
      (price==='all' || (price==='budget' ? p.priceUSD<=20 : p.priceUSD>=30)) &&
      (color==='all' || p.color===color) &&
      (model==='all' || p.model===model)
    ));
  }, [products, cat, price, color, model]);

  const suggestions = useMemo(() => {
    const items = Object.values(state.items).map((i)=>i.product.id);
    const s = [];
    if (items.includes('pillow') && !items.includes('sheets-2')) s.push('sheets-2');
    if (items.includes('light-blanket') && !items.includes('bed-cover')) s.push('bed-cover');
    return products.filter((p)=>s.includes(p.id));
  }, [state, products]);

  return (
    <div className="container-padded py-8">
      <h1 className="text-3xl font-bold">Build Your Custom Package</h1>
      <div className="mt-4 grid md:grid-cols-[280px_1fr] gap-6">
        <aside className="card p-4 space-y-3">
          <div className="font-semibold">Filters</div>
          <select className="border rounded p-2 w-full" value={cat} onChange={(e)=>setCat(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map((c)=> <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
          <select className="border rounded p-2 w-full" value={price} onChange={(e)=>setPrice(e.target.value)}>
            <option value="all">Any price</option>
            <option value="budget">Budget</option>
            <option value="premium">Premium</option>
          </select>
          <select className="border rounded p-2 w-full" value={color} onChange={(e)=>setColor(e.target.value)}>
            <option value="all">Any color</option>
            <option value="white">White</option>
            <option value="blue">Blue</option>
          </select>
          <select className="border rounded p-2 w-full" value={model} onChange={(e)=>setModel(e.target.value)}>
            <option value="all">Any model</option>
            <option value="standard">Standard</option>
            <option value="soft">Soft</option>
            <option value="500ml">500ml</option>
          </select>
        </aside>
        <div>
          <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
            {filtered.map((p)=> <ProductCard key={p.id} product={p} />)}
          </div>
          {suggestions.length>0 && (
            <div className="mt-8">
              <div className="text-xl font-semibold">You may also want</div>
              <div className="grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6 mt-3">
                {suggestions.map((p)=> <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


