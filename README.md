## From Home with Love – Demo eCommerce

A premium, warm, and trust-building shopping experience for curated dorm-life packages.

### Tech Stack
- Frontend: React + Vite + TailwindCSS + Framer Motion
- Backend: Node.js + Express + Stripe (multi-currency)
- Database: MongoDB (optional; app works with in-memory demo data without Mongo)

### Quick Start (Windows / macOS / Linux)
1. Copy `.env.example` to `server/.env` after setup (see below).
2. Install all dependencies:
   ```sh
   npm run install:all
   ```
3. Run both client and server in dev mode:
   ```sh
   npm run dev
   ```
4. Open `http://localhost:5173`.

### Environment
Create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/from-home-with-love
STRIPE_SECRET_KEY=sk_test_XXXXXXXXXXXXXXXXXXXXXXXX
CLIENT_URL=http://localhost:5173
CURRENCY_DEFAULT=USD
JWT_SECRET=dev-secret
# Optional SMTP for email verification/reset (if omitted, emails are logged to console)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=example
SMTP_PASS=example
MAIL_FROM=From Home <no-reply@fromhome.example>
```

If you do not provide `MONGODB_URI` or Stripe keys, the app still runs using demo data and a mock checkout button.

### Build
```sh
npm run build
```

### Structure
- `client/` – Vite React app with TailwindCSS, animations, and pages/components.
- `server/` – Express API with demo data, optional Mongo persistence, and Stripe checkout session creation.
  - Auth endpoints: register, login, verify email, request/reset password

### Notes
- Images are lightweight SVG/placeholder assets included for demo.
- The UI includes English/Hebrew toggle, high-contrast toggle, and accessible font sizes.
