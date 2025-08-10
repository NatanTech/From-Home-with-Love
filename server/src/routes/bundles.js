import { Router } from 'express';
import demo from '../seed/demoData.js';

const router = Router();

router.get('/', (req, res) => {
  res.json(demo.bundles);
});

export default router;


