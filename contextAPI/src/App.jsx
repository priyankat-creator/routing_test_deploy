import React from 'react'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import StudentContext from './helper/StudentContext'

function App() {
  const student = {
    id:101,
    attendance:84,
    name:"Datta"
  }
  return (
    <div>
      <StudentContext.Provider value={{student}}>
          <Navbar />
           <Dashboard />

      </StudentContext.Provider>
      
      
    </div>
  )
}

export default App
