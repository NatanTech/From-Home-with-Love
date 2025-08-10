import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CategoryGrid() {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    axios.get(`${API}/api/products/categories`).then((r) => setCategories(r.data));
  }, []);
  const { t } = useTranslation();
  return (
    <section className="container-padded mt-12">
      <h2 className="text-2xl font-bold mb-6">{t('shopByCategory')}</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories.slice(0, 6).map((c) => (
          <Link key={c.id} to={`/category/${c.slug}`} className="card p-4 hover:shadow-lg transition-shadow">
            <img alt="" src={c.image} className="w-full h-40 object-contain" />
            <div className="mt-3 font-semibold">{c.title}</div>
            <div className="text-sm opacity-70">{c.subtitle}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}


