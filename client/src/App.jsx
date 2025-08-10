import { Routes, Route, Link } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { CartProvider } from './context/CartContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import HomePage from './pages/HomePage.jsx';
import CategoryPage from './pages/CategoryPage.jsx';
import CustomPage from './pages/CustomPage.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import LanguageToggle from './components/LanguageToggle.jsx';
import ContrastToggle from './components/ContrastToggle.jsx';

const Builder = lazy(() => import('./pages/Builder.jsx'));
const Login = lazy(() => import('./pages/Login.jsx'));
const Register = lazy(() => import('./pages/Register.jsx'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword.jsx'));
const ResetPassword = lazy(() => import('./pages/ResetPassword.jsx'));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
      <div className="min-h-screen flex flex-col" data-contrast="normal">
        <header className="bg-cream sticky top-0 z-40 border-b border-gray-100">
          <div className="container-padded py-3 flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 font-bold text-lg">
              <span className="inline-block w-8 h-8 rounded-lg bg-rose" />
              From Home with Love
            </Link>
            <nav className="ml-auto flex items-center gap-3">
              <Link className="btn-secondary" to="/custom">Start Your Package</Link>
              <Link className="btn-secondary" to="/login">Login</Link>
              <LanguageToggle />
              <ContrastToggle />
            </nav>
          </div>
        </header>
        <main className="flex-1">
          <Suspense fallback={<div className="container-padded py-10">Loading…</div>}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/category/:slug" element={<CategoryPage />} />
              <Route path="/custom" element={<CustomPage />} />
              <Route path="/builder" element={<Builder />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot" element={<ForgotPassword />} />
              <Route path="/reset" element={<ResetPassword />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </Suspense>
        </main>
        <footer className="bg-white border-t mt-16">
          <div className="container-padded py-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div>
              <div className="font-bold text-lg">Contact</div>
              <div>Email: hello@fromhomewithlove.example</div>
              <a className="text-moss underline" href="#">WhatsApp us</a>
            </div>
            <div className="text-center">
              <div className="font-semibold">Payments</div>
              <div className="flex justify-center gap-2 mt-2 opacity-80">
                <span className="w-10 h-6 bg-gray-200 rounded" />
                <span className="w-10 h-6 bg-gray-200 rounded" />
                <span className="w-10 h-6 bg-gray-200 rounded" />
              </div>
            </div>
            <div className="text-right opacity-70">© {new Date().getFullYear()} From Home with Love</div>
          </div>
        </footer>
        <CartDrawer />
      </div>
      </CartProvider>
    </AuthProvider>
  );
}


