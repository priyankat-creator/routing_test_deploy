import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Dashboard() {
  return (
    <div>
      <h2>Dahsboiard Page</h2>
      <p>Can check your a ttendnac e and marks progress  here</p>
      <hr />
      <Link to='assignment'>Assignment Score</Link> { "    ||   "}
      <Link to ='project'>Project Stats</Link>
      <Outlet />
      {/* placeholder, to render the nested component */}
    </div>
  )
}

export default Dashboard
