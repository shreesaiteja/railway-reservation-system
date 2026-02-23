import React, { useEffect, useState } from 'react'
import * as api from '../api/mockApi'
import { Link } from 'react-router-dom'

export default function MyBookings(){
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    let mounted = true
    api.getMyBookings().then(b => { if (mounted) setBookings(b); }).catch(()=>{}).finally(()=>{ if (mounted) setLoading(false) })
    return ()=>{ mounted = false }
  },[])

  if (loading) return <div>Loading your bookings...</div>
  if (!bookings.length) return <div className="card p-3">No bookings found. <Link to="/">Search trains</Link></div>

  return (
    <div>
      <h4>My Bookings</h4>
      {bookings.map(b => (
        <div key={b.id} className="card p-3 mb-2">
          <div className="d-flex justify-content-between">
            <div>
              <div><strong>ID:</strong> {b.id}</div>
              <div><strong>Train:</strong> {b.trainName || b.trainId}</div>
              <div><strong>Passenger:</strong> {b.passengerName}</div>
              <div><strong>Seats:</strong> {b.seats} | <strong>Fare:</strong> {b.fare}</div>
              {b.user && (
                <div className="mt-2"><strong>Booked by:</strong> {b.user.name} ({b.user.email})</div>
              )}
            </div>
            <div className="text-end">
              <div><strong>Payment:</strong> {b.paymentStatus || 'PENDING'}</div>
              {b.transactionId && <div><small>Txn: {b.transactionId}</small></div>}
              <div className="mt-2"><Link to={`/confirmation/${b.id}`} className="btn btn-sm btn-outline-primary">View</Link></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}