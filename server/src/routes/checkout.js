import { Router } from 'express';
import Stripe from 'stripe';
import demo from '../seed/demoData.js';

const router = Router();

const stripeSecret = process.env.STRIPE_SECRET_KEY || '';
const stripe = stripeSecret ? new Stripe(stripeSecret) : null;

router.post('/create-session', async (req, res) => {
  try {
    const { items, currency } = req.body;
    if (!stripe) {
      return res.json({
        ok: true,
        url: 'https://example.com/mock-checkout',
        mock: true,
      });
    }
    const lineItems = items.map((item) => {
      const product = demo.products.find((p) => p.id === item.productId);
      if (!product) return null;
      const unitAmount = Math.round(
        (currency === 'ILS' ? product.priceILS : product.priceUSD) * 100
      );
      return {
        quantity: item.quantity || 1,
        price_data: {
          currency: (currency || 'USD').toLowerCase(),
          product_data: {
            name: product.name,
            description: product.benefit,
          },
          unit_amount: unitAmount,
        },
      };
    }).filter(Boolean);

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: lineItems,
      success_url: `${process.env.CLIENT_URL}/success`,
      cancel_url: `${process.env.CLIENT_URL}/cart`,
    });

    res.json({ ok: true, url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, message: 'Checkout failed' });
  }
});

export default router;


