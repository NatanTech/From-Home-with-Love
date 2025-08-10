import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import Seo from '../components/Seo.jsx';
import CategoryHeader from '../components/CategoryHeader.jsx';
import { useTranslation } from 'react-i18next';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CategoryPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [filter, setFilter] = useState('recommended');
  const { setOpen, totalUSD, totalILS } = useCart();
  const { t } = useTranslation();

  useEffect(() => {
    setData(null);
    axios.get(`${API}/api/products/category/${slug}`).then((r) => setData(r.data));
  }, [slug]);

  if (!data) return <div className="container-padded py-10">Loading…</div>;
  const { category, items } = data;
  let products = items;
  if (filter === 'recommended') products = items.filter((p) => p.badge);
  if (filter === 'budget') products = items.filter((p) => p.priceUSD <= 20);
  if (filter === 'premium') products = items.filter((p) => p.priceUSD >= 30);

  return (
    <div className="container-padded py-8">
      <Seo title={category.title} description={category.subtitle} />
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <CategoryHeader title={category.title} subtitle={category.subtitle} />
        <div className="flex gap-2">
          {['recommended','all','budget','premium'].map((f) => (
            <button key={f} className={`btn-secondary ${filter===f?'ring-2 ring-moss':''}`} onClick={() => setFilter(f)}>
              {f === 'recommended' ? t('recommended') : f === 'all' ? t('allItems') : f === 'budget' ? t('budget') : t('premium')}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-[1fr_320px] gap-6 mt-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <aside className="hidden md:block">
          <div className="card p-5 md:sticky md:top-24">
            <div className="font-semibold">{t('yourPackage')}</div>
            <div className="flex justify-between mt-3">
              <span>Total (USD)</span>
              <span className="font-bold">${totalUSD.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm opacity-70">
              <span>Approx ILS</span>
              <span>₪{totalILS.toFixed(2)}</span>
            </div>
            <button className="btn-primary w-full mt-4" onClick={() => setOpen(true)}>{t('reviewCart')}</button>
          </div>
        </aside>
      </div>

      <div className="fixed bottom-4 left-0 right-0 md:hidden">
        <div className="container-padded">
          <button className="btn-primary w-full" onClick={() => setOpen(true)}>{t('viewCart')}</button>
        </div>
      </div>
    </div>
  );
}


