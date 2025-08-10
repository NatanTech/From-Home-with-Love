import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext.jsx';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CartDrawer() {
  const { t } = useTranslation();
  const { state, open, setOpen, dispatch, totalUSD, totalILS } = useCart();
  const items = Object.values(state.items);

  const checkout = async () => {
    const body = {
      items: items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
      currency: 'USD',
    };
    const { data } = await axios.post(`${API}/api/checkout/create-session`, body);
    window.location.href = data.url;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.25 }} className="fixed right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-xl z-50">
          <div className="p-4 border-b flex items-center justify-between">
            <div className="font-semibold">{t('yourPackage')}</div>
            <button onClick={() => setOpen(false)} className="text-gray-500">✕</button>
          </div>
          <div className="p-4 space-y-3 overflow-y-auto h-[calc(100%-200px)]">
            {items.length === 0 && <div className="opacity-70">Your package is empty.</div>}
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center gap-3">
                <img alt="" src={product.image} className="w-14 h-14 object-contain" />
                <div className="flex-1">
                  <div className="font-medium">{product.name}</div>
                  <div className="text-sm opacity-70">Qty: <input className="border rounded px-2 w-16" type="number" min={1} value={quantity} onChange={(e) => dispatch({ type: 'update', id: product.id, quantity: parseInt(e.target.value || '1') })} /></div>
                </div>
                <div className="font-semibold">${(product.priceUSD * quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t space-y-2">
            <div className="flex justify-between font-semibold">
              <span>Total (USD)</span>
              <span>${totalUSD.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm opacity-70">
              <span>Approx ILS</span>
              <span>₪{totalILS.toFixed(2)}</span>
            </div>
            <button className="btn-primary w-full" disabled={items.length === 0} onClick={checkout}>{t('checkout')}</button>
            <button className="w-full btn-secondary" onClick={() => dispatch({ type: 'clear' })}>{t('clear')}</button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}


