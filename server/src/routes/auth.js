import { Router } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import User from '../models/User.js';
import { sendMail } from '../utils/email.js';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

function sign(user) {
  return jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
}

router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'Email already registered' });
    const passwordHash = await bcrypt.hash(password, 10);
    const emailVerifyToken = crypto.randomBytes(32).toString('hex');
    const user = await User.create({ email, name, passwordHash, emailVerifyToken, provider: 'local' });
    const verifyUrl = `${process.env.CLIENT_URL}/verify?token=${emailVerifyToken}`;
    await sendMail({ to: email, subject: 'Verify your email', html: `<p>Welcome! Verify your email: <a href="${verifyUrl}">${verifyUrl}</a></p>` });
    res.json({ ok: true, id: user._id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Registration failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash || '');
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = sign(user);
    res.json({ ok: true, token, verified: user.verified, name: user.name, email: user.email });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'Login failed' });
  }
});

router.get('/verify', async (req, res) => {
  const { token } = req.query;
  const user = await User.findOne({ emailVerifyToken: token });
  if (!user) return res.status(400).json({ message: 'Invalid token' });
  user.verified = true;
  user.emailVerifyToken = undefined;
  await user.save();
  res.json({ ok: true });
});

router.post('/request-reset', async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.json({ ok: true });
  user.resetToken = crypto.randomBytes(32).toString('hex');
  user.resetTokenExp = new Date(Date.now() + 1000 * 60 * 30);
  await user.save();
  const url = `${process.env.CLIENT_URL}/reset?token=${user.resetToken}`;
  await sendMail({ to: email, subject: 'Password reset', html: `<p>Reset your password: <a href="${url}">${url}</a></p>` });
  res.json({ ok: true });
});

router.post('/reset-password', async (req, res) => {
  const { token, password } = req.body;
  const user = await User.findOne({ resetToken: token, resetTokenExp: { $gt: new Date() } });
  if (!user) return res.status(400).json({ message: 'Invalid or expired token' });
  user.passwordHash = await bcrypt.hash(password, 10);
  user.resetToken = undefined;
  user.resetTokenExp = undefined;
  await user.save();
  res.json({ ok: true });
});

router.get('/me', async (req, res) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(payload.id).select('email name verified');
    res.json({ ok: true, user });
  } catch (e) {
    res.status(401).json({ message: 'Unauthorized' });
  }
});

// OAuth placeholders; only active when env vars exist
router.get('/providers', (req, res) => {
  res.json({
    google: Boolean(process.env.GOOGLE_CLIENT_ID),
    facebook: Boolean(process.env.FACEBOOK_CLIENT_ID),
    apple: Boolean(process.env.APPLE_CLIENT_ID),
  });
});

export default router;


