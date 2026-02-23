import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import * as api from '../api/mockApi'

export default function Confirmation(){
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);

  useEffect(()=>{
    async function load(){
      try {
        const b = await api.getBooking(bookingId);
        setBooking(b);
      } catch (err) {
        setBooking({ id: bookingId, message: 'Booking details not available (mock or protected endpoint).' });
      }
    }
    load();
  }, [bookingId]);

  async function handlePay() {
    try {
      const method = booking.paymentMethod || 'stripe';
      await api.processPayment(booking.id, method);
      const updated = await api.getBooking(bookingId);
      setBooking(updated);
      alert('Payment completed (mock)');
    } catch (err) { alert(err.message || err); }
  }

  if (!booking) return <div>Loading confirmation...</div>

  return (
    <div className="card p-3">
      <h4>Booking Confirmed</h4>
      <p><strong>Booking ID:</strong> {booking.id}</p>
      {booking.trainName && <p><strong>Train:</strong> {booking.trainName}</p>}
      {booking.passengerName && <p><strong>Passenger:</strong> {booking.passengerName}</p>}
      <p><strong>Payment method:</strong> {booking.paymentMethod || 'n/a'}</p>
      <p><strong>Payment status:</strong> {booking.paymentStatus || 'PENDING'}</p>
      {booking.transactionId && <p><strong>Transaction:</strong> {booking.transactionId}</p>}

      {booking.paymentStatus !== 'PAID' && (
        <div className="mt-3">
          <button className="btn btn-success me-2" onClick={handlePay}>Complete payment (mock)</button>
        </div>
      )}

      <p className="mt-3">Thank you — your booking is recorded.</p>
      <Link to="/" className="btn btn-outline-primary mt-2">Back to search</Link>
    </div>
  )
}
