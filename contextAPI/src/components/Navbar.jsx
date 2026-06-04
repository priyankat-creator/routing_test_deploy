import React from 'react'
import { useContext } from 'react'
import StudentContext from '../helper/StudentContext'

function Navbar() {
    const {student} = useContext(StudentContext)
  return (
    <div>
      <h1>Naviagtion bar</h1>
      <p>Welcome {student.name}</p>
    </div>
  )
}

export default Navbar
