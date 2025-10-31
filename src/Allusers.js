import { Link } from "react-router-dom";
import Data from "./Data";
import React from 'react'

function Allusers() {
  return (
    <div className="maincard">
      {
        Data.map((item)=>(
            <div className='card'>
                <p>{item.id}</p>
                <p>{item.name}</p>
                <p>{item.username}</p>
                <p>{item.email}</p>
                <Link to={`/all/${item.id}`} key={item.id}> <button>Know more!</button>
                </Link>

                </div>
        ))
      }
    </div>
  )
}
export default Allusers
