import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [ok, setOk] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/api/auth/register`, { email, password, name });
      setOk(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  if (ok) return (
    <div className="container-padded py-10 max-w-md">
      <div className="card p-6">
        <div className="font-semibold">Check your email</div>
        <p className="opacity-70">We sent a verification link. Please verify to complete registration.</p>
        <Link className="text-moss underline mt-3 inline-block" to="/login">Go to login</Link>
      </div>
    </div>
  );

  return (
    <div className="container-padded py-10 max-w-md">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form onSubmit={submit} className="card p-6 space-y-3">
        {error && <div className="text-red-600">{error}</div>}
        <input className="border rounded w-full p-2" placeholder="Full name" value={name} onChange={(e)=>setName(e.target.value)} />
        <input className="border rounded w-full p-2" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="border rounded w-full p-2" placeholder="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <button className="btn-primary w-full" type="submit">Create account</button>
      </form>
      <div className="mt-3 text-sm">Already have an account? <Link className="text-moss underline" to="/login">Login</Link></div>
    </div>
  );
}


