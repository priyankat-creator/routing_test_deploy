import React from 'react'
import { useState } from 'react'
import CompB from './CompB';
import UserContext from '../UserContext';

function CompA() {
    const [user,setUser] = useState("Datta");
  return (
    <div className='card'>
      <h2>COMPA</h2>
      <p>USER_A:{user}</p>

      <UserContext.Provider value={{user,setUser}}>
       <CompB />
      </UserContext.Provider>
    </div>
  )
}

export default CompA
