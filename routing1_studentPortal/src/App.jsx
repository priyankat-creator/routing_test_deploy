import React from 'react'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'
import AssignmentScore from './pages/AssignmentScore'
import Project_sub_sta from './pages/Project_sub_sta'
import CourseDetails from './pages/CourseDetails'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const isLoggedIn =false;
  
  return (
    <div>
      <h1>Student Leanring Portal</h1>
      <BrowserRouter>
         <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/courses' element={<Courses />} />
    <Route path='/courses/:courseId' element={<CourseDetails />} />

          <Route path='/dashboard' element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <Dashboard />
            </ProtectedRoute>
            }>
            <Route path='assignment' element={<AssignmentScore />} /> 
            <Route path='project' element={<Project_sub_sta />} />
          
          </Route>
          <Route path='/login' element={<Login />} />
    <Route path='*' element={<NotFound />} />
         </Routes>
      
      </BrowserRouter>
    </div>
  )
}

export default App


//routing helps to  render  diffent compoennts  
// based on url -- instead of  full page reload

