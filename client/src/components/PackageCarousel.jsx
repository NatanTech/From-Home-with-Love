import { useEffect, useState } from 'react';
import axios from 'axios';
import { useCart } from '../context/CartContext.jsx';
import { useTranslation } from 'react-i18next';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function PackageCarousel() {
  const [bundles, setBundles] = useState([]);
  const { dispatch, setOpen } = useCart();
  const { t } = useTranslation();

  useEffect(() => {
    axios.get(`${API}/api/bundles`).then((r) => setBundles(r.data));
  }, []);

  const addBundle = async (bundle) => {
    // Fetch all products to resolve bundle products locally
    const { data: all } = await axios.get(`${API}/api/products/all`);
    bundle.items.forEach(({ productId, quantity }) => {
      const product = all.find((p) => p.id === productId);
      if (product) dispatch({ type: 'add', product, quantity });
    });
    setOpen(true);
  };

  return (
    <section className="container-padded mt-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">{t('readyMade')}</h2>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2">
        {bundles.map((b) => (
          <div key={b.id} className="min-w-[280px] card p-5">
            <div className="font-semibold">{b.name}</div>
            <div className="text-sm opacity-70 mt-1">{b.description}</div>
            <button className="btn-primary mt-4 w-full" onClick={() => addBundle(b)}>Add Bundle</button>
          </div>
        ))}
      </div>
    </section>
  );
}


