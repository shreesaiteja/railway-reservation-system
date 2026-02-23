import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import * as api from '../api/mockApi'
import * as auth from '../utils/auth'

export default function Booking(){
  const { trainId } = useParams();
  const [train, setTrain] = useState(null);
  const [name, setName] = useState('');
  const [seats, setSeats] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('stripe');
  const [formError, setFormError] = useState(null);
  const navigate = useNavigate();

  useEffect(()=>{
    async function load(){
      const results = await api.searchTrains('City A','City B');
      setTrain(results.find(t=>t.id===trainId) || results[0]);
    }
    load();
  }, [trainId]);

  async function submit(e){
    e.preventDefault();
    // client-side validation
    if (!name) return setFormError('Passenger name is required');
    if (seats < 1) return setFormError('Seats must be at least 1');
    setFormError(null);
    try {
      const booking = await api.book({ trainId, passengerName: name, seats, fare: (train?.fare || 0), paymentMethod });
      navigate(`/confirmation/${booking.id}`);
    } catch (err) { setFormError(err.message || String(err)); }
  }

  if (!train) return <div>Loading train...</div>
  return (
    <div className="card p-3">
      <h4>Book: {train.name} ({train.id})</h4>
      {formError && <div className="alert alert-danger">{formError}</div>}
      <form onSubmit={submit}>
        <div className="mb-2"><input className="form-control" placeholder="Passenger name" value={name} onChange={e=>setName(e.target.value)} required /></div>
        <div className="mb-2"><input className="form-control" type="number" value={seats} onChange={e=>setSeats(Number(e.target.value))} min={1} max={train.availableSeats} /></div>
        <div className="mb-2">
          <label className="form-label">Payment method</label>
          <select className="form-select" value={paymentMethod} onChange={e=>setPaymentMethod(e.target.value)}>
            <option value="stripe">Card (Stripe)</option>
            <option value="paypal">PayPal</option>
            <option value="razorpay">Razorpay / UPI</option>
            <option value="cash">Pay at station</option>
          </select>
        </div>
        <button className="btn btn-primary">Confirm booking</button>
      </form>
    </div>
  )
}
