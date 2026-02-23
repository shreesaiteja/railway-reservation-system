import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Search from './pages/Search'
import Booking from './pages/Booking'
import Confirmation from './pages/Confirmation'
import MyBookings from './pages/MyBookings'
import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Search />} />
          <Route path="signup" element={<Signup />} />
          <Route path="login" element={<Login />} />
          <Route path="book/:trainId" element={<Booking />} />
          <Route path="confirmation/:bookingId" element={<Confirmation />} />
          <Route path="mybookings" element={<MyBookings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
