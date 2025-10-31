import React from 'react'
import {Link} from 'react-router-dom'
function Navbar() {
  return (
    <div>
        <nav className='nav'>
            <Link to="/home" className='navbar'>Home</Link>
            <Link to="/about" className='navbar'>About</Link>
            <Link to="/service" className='navbar'>service</Link>
            <Link to="/user" className='navbar'>Link</Link>
            <Link to="/All" className='navbar'>Allusers</Link>
            <Link to="/all/id" className='navbar'>Userdetails</Link>
            </nav> 
    </div>
  )
}

export default Navbar