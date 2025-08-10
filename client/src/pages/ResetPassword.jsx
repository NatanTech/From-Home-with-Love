import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token');
  const [password, setPassword] = useState('');
  const [ok, setOk] = useState(false);
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    await axios.post(`${API}/api/auth/reset-password`, { token, password });
    setOk(true);
    setTimeout(() => navigate('/login'), 1500);
  };
  return (
    <div className="container-padded py-10 max-w-md">
      {ok ? <div className="card p-6">Password updated. Redirecting…</div> : (
        <form onSubmit={submit} className="card p-6 space-y-3">
          <input className="border rounded w-full p-2" type="password" placeholder="New password" value={password} onChange={(e)=>setPassword(e.target.value)} />
          <button className="btn-primary w-full">Update password</button>
        </form>
      )}
    </div>
  );
}


