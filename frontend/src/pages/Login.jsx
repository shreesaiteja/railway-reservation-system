import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as api from '../api/mockApi'
import * as auth from '../utils/auth'

export default function Login(){
  const [form, setForm] = useState({email:'', password:''});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.login(form);
      if (res?.user) {
        // Successful login
        if (import.meta.env.VITE_API_URL) {
          // backend sets HttpOnly cookie; reload so NavBar fetches /auth/me
          window.location.href = '/';
        } else {
          navigate('/');
        }
      }
    } catch (err) { 
      setError(err.message || String(err));
      setLoading(false);
    }
  }

  return (
    <div className="card p-4">
      <h3>Login</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={submit}>
        <div className="mb-2">
          <input className="form-control" type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required disabled={loading} />
        </div>
        <div className="mb-2">
          <input className="form-control" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required disabled={loading} />
        </div>
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Logging in...' : 'Log in'}</button>
      </form>
    </div>
  )
}
