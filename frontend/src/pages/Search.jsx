import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import * as api from '../api/mockApi'

export default function Search(){
  const [from, setFrom] = useState('City A');
  const [to, setTo] = useState('City B');
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{ search(); }, []);

  async function search(e){
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const results = await api.searchTrains(from, to);
      setTrains(results);
    } catch (err) { console.error(err); setTrains([]); }
    setLoading(false);
  }

  return (
    <div>
      <div className="hero">
        <div style={{flex:1}}>
          <div className="title">Find & book trains — fast and simple</div>
          <div className="subtitle">Search schedules, select seats and complete payment securely. Try our mock payment options for quick testing.</div>
        </div>
        <div className="hero-graphic">RAIL</div>
      </div>

      <div className="card p-3 mb-3">
        <form onSubmit={search} className="row g-2 align-items-end">
          <div className="col"><label className="form-label">From</label><input className="form-control" value={from} onChange={e=>setFrom(e.target.value)} /></div>
          <div className="col"><label className="form-label">To</label><input className="form-control" value={to} onChange={e=>setTo(e.target.value)} /></div>
          <div className="col-auto"><button className="btn btn-primary">Search</button></div>
        </form>
      </div>

      {loading ? <div>Loading…</div> : (
        <div className="list-group">
          {trains.length === 0 && <div className="text-muted">No trains found</div>}
          {trains.map(t => (
            <div key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-bold">{t.name} — {t.id}</div>
                <div className="text-muted">{t.fromStation} → {t.toStation}</div>
                <div>Seats: {t.availableSeats} • Fare: ₹{t.fare}</div>
              </div>
              <div>
                <Link className="btn btn-sm btn-success" to={`/book/${t.id}`}>Book</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
