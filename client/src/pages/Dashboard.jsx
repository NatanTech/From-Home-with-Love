import { useAuth } from '../context/AuthContext.jsx';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || '';
  return (
    <div className="container-padded py-10">
      <div className="grid gap-6">
        <div className="bg-gradient-to-br from-rose via-cream to-sky rounded-xl p-8 shadow-soft">
          <div className="text-2xl md:text-3xl font-bold">Welcome{firstName ? `, ${firstName}` : ''} 👋</div>
          <p className="opacity-90 mt-1">Plan your child’s smooth landing in Israel in minutes.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn-primary" to="/custom">Start a Package</Link>
            <Link className="btn-secondary" to="/builder">Build from All Items</Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="card p-6">
            <div className="font-semibold">Your Progress</div>
            <div className="mt-3 text-sm opacity-80">Add essential bedding and bath items. You’re 40% there.</div>
          </div>
          <div className="card p-6">
            <div className="font-semibold">Recommended Next</div>
            <div className="mt-3 text-sm opacity-80">Thermal bottle, toiletry bag, and sheet set.</div>
          </div>
          <div className="card p-6">
            <div className="font-semibold">Help & Support</div>
            <div className="mt-3 text-sm opacity-80">WhatsApp us anytime. We’re here to help.</div>
          </div>
        </div>
      </div>
    </div>
  );
}


