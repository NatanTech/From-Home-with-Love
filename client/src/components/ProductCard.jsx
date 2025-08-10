import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext.jsx';

export default function ProductCard({ product, currency = 'USD' }) {
  const [qty, setQty] = useState(1);
  const { dispatch } = useCart();
  const price = currency === 'ILS' ? product.priceILS : product.priceUSD;
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative card p-4">
      {product.badge && <div className="badge">Most Parents Choose This</div>}
      <img alt="" src={product.image} onError={(e)=>{e.currentTarget.onerror=null; e.currentTarget.src='/images/product-placeholder.svg';}} className="w-full h-40 object-contain" />
      <div className="mt-3 font-semibold">{product.name}</div>
      <div className="text-sm opacity-70">{product.benefit}</div>
      <div className="mt-2 font-bold">{currency} {price.toFixed(2)}</div>
      <div className="mt-3 flex items-center gap-2">
        <input type="number" min={1} value={qty} onChange={(e) => setQty(parseInt(e.target.value || '1'))} className="w-16 border rounded-lg px-2 py-1" />
        <button className="btn-primary" onClick={() => dispatch({ type: 'add', product, quantity: qty })}>Add to package</button>
      </div>
    </motion.div>
  );
}


