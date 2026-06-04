import React from 'react'
import CompC from './CompC'
import { useContext } from 'react'
import UserContext from '../UserContext'

function CompB() {
    const {user} = useContext(UserContext)
  return (
    <div className='card'>
        <h2>CompB</h2>
        <p>USER_B:{user}</p>
        <CompC />
      
    </div>
  )
}

export default CompB
