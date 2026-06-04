import React from 'react'
import { useContext } from 'react'
import StudentContext from '../helper/StudentContext'

function AttendancePanel() {
    const {student} = useContext(StudentContext)
  return (
    <div>
      <h1>Your attendance is :{student.attendance}</h1>
    </div>
  )
}

export default AttendancePanel
