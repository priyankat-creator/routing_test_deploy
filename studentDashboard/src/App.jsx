import Attendance from "./components/Attendance"
import CoursesEnrolled from "./components/CourseEnrolled"
import Profile from "./components/Profile"
import Header from "./components/Header"
import Footer from "./components/Footer"

function App()
{
  const userName = "Priya"

  return(
    <div>
      <h1> Welcome to {userName.toUpperCase()}'s Dashboard</h1>
      <Header />
      <main>
        <Profile />
        <CoursesEnrolled />
        <Attendance />
      </main>
      <Footer />

    </div>
  )
}
export default App