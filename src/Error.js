import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Error() {
  const nav=useNavigate();
  function handle(){
    nav('/home')
  }
  return (
    <div>
      <h1>Error not found</h1>
      {/* <Link to="/home"><button>Click</button></Link> */}
      <button onClick={handle}>Go back</button>
    </div>
  )
}

export default Error
