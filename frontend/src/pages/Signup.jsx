import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import * as api from '../api/mockApi'
import * as auth from '../utils/auth'

export default function Signup(){
  const [form, setForm] = useState({name:'', email:'', password:''});
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    try {
      const res = await api.signup(form);
      // backend sets HttpOnly cookie; reload so NavBar reads /auth/me when API is enabled
      if (res?.user || !import.meta.env.VITE_API_URL) {
        if (import.meta.env.VITE_API_URL) {
          window.location.reload();
        } else {
          navigate('/');
        }
      } else {
        navigate('/login');
      }
    } catch (err) { setError(err.message || String(err)); }
  }

  return (
    <div className="card p-4">
      <h3>Signup</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={submit}>
        <div className="mb-2">
          <input className="form-control" placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} required />
        </div>
        <div className="mb-2">
          <input className="form-control" type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
        </div>
        <div className="mb-2">
          <input className="form-control" type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
        </div>
        <button className="btn btn-primary">Sign up</button>
      </form>
    </div>
  )
}
