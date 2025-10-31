import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function User() {
  return (
    <div>
      <h1>I am from user page</h1>
      <Link to="first" className='navbar'>First user</Link>
      <Link to="second" className='navbar'>Second user</Link>
      <Outlet/>
       

       
    </div>
  )
}
