import React from 'react'
import Data from './Data';
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom';

function Userdetails() {
    const {id}=useParams();
    const update= Data.find((item)=>item.id==parseInt(id));
  return (
    <div>
      {/* <h1>I am from Userdetails</h1> */}
      <h1>{update.id}</h1>
      <h1>{update.name}</h1>
      <h1>{update.username}</h1>
      <h1>{update.email}</h1>
      <Link to="/all"><button>Go back</button></Link>

    </div>
  )
}

export default Userdetails
