import React from 'react'
import { useParams } from 'react-router-dom'

function CourseDetails() {
      const {courseId}= useParams();
  return (
    <div>
      <h2>Viewing details of course </h2>
      <p>courseId: {courseId}</p>
    </div>
  )
}

export default CourseDetails
