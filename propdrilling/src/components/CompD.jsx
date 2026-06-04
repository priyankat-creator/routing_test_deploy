import React from 'react'
import { useContext } from 'react';
import UserContext from '../UserContext';

function CompD() {
    const {user,setUser}= useContext(UserContext)
    const changeUser = ()=>{
        setUser("Anagha");
    }

  return (
    <div className='card'>
      <h2>CompD</h2>
      <p>USER_D:{user}</p>
      <button onClick={changeUser}> 
        Change USER
      </button>
    </div>
  )
}

export default CompD
