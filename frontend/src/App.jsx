import React from 'react'
import { Outlet, Link } from 'react-router-dom'
import NavBar from './components/NavBar'

export default function App(){
  return (
    <>
      <NavBar />
      <div className="container mt-4">
        <Outlet />
      </div>
    </>
  )
}
