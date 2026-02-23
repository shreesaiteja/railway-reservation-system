import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as api from '../api/mockApi'

export default function NavBar(){
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    let mounted = true;
    // Fetch current user on component mount
    api.getCurrentUser()
      .then(u => { 
        if (mounted && u) setUser(u); 
      })
      .catch(()=>{})
      .finally(() => { if (mounted) setLoading(false); });
    return ()=>{ mounted = false; }
  },[]);

  async function logout(){
    try { await api.logout(); } catch(_) {}
    setUser(null);
    navigate('/');
    window.location.href = '/';
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        <Link className="navbar-brand" to="/">Railway</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            {!loading && user ? (
              <>
                <li className="nav-item"><Link className="nav-link" to="/mybookings">My Bookings</Link></li>
                <li className="nav-item nav-link">{user.name}</li>
                <li className="nav-item"><button className="btn btn-sm btn-outline-light" onClick={logout}>Logout</button></li>
              </>
            ) : !loading ? (
              <>
                <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/signup">Signup</Link></li>
              </>
            ) : null}
          </ul>
        </div>
      </div>
    </nav>
  )
}
