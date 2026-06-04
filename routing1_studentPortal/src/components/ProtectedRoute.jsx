import React from 'react'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({isLoggedIn,children}) {
    if(!isLoggedIn){
        return <Navigate to='/login' />;
    }
    return children;
  return (
    <div>
      
    </div>
  )
}

export default ProtectedRoute
