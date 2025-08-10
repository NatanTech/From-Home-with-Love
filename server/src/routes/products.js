import { Router } from 'express';
import demo from '../seed/demoData.js';

const router = Router();

router.get('/categories', (req, res) => {
  res.json(demo.categories.map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle,
    image: c.image,
  })));
});

router.get('/category/:slug', (req, res) => {
  const { slug } = req.params;
  const category = demo.categories.find((c) => c.slug === slug);
  if (!category) return res.status(404).json({ message: 'Category not found' });
  const items = demo.products.filter((p) => p.category === category.id);
  res.json({ category, items });
});

router.get('/all', (req, res) => {
  res.json(demo.products);
});

export default router;


