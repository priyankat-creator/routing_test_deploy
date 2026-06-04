import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div>
      <nav>
        <Link to='/'>Home</Link> { "||" }
        <Link to='/courses'>Courses</Link> { "||" }
        <Link to='/dashboard'>Dashbaord</Link> 
      </nav>
    </div>
  )
}

export default Navbar
