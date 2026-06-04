import React from 'react'
import { Link } from 'react-router-dom';
function Courses() {
    const courses = [{
        id:101,
        name:"REact",
        duration:"12  weeks"
    },
{
    id:102,
    name:"DBMS",
    duration:"24 weeks"
}];

  return (
    <div>
      <h1>Courses Page</h1>
      <p>Explore our industry ready courses  being offred</p>
      {
        courses.map((course)=>(
            <div key={course.id}>
                <h3>{course.name}</h3>
                <h4>Duration: {course.duration}</h4>
                <Link to ={
                    `/courses/${course.id}`}>
                        View Course Details
                    </Link>
                
                
            </div>

        ))
      }
    </div>
  )
}

export default Courses
