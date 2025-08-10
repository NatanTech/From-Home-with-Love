import { useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    await axios.post(`${API}/api/auth/request-reset`, { email });
    setSent(true);
  };
  return (
    <div className="container-padded py-10 max-w-md">
      {sent ? (
        <div className="card p-6">Check your email for a reset link.</div>
      ) : (
        <form onSubmit={submit} className="card p-6 space-y-3">
          <input className="border rounded w-full p-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
          <button className="btn-primary w-full">Send reset link</button>
        </form>
      )}
    </div>
  );
}


