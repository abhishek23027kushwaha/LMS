import React from 'react'
import { Routes , Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import SignUp from './pages/SignUp.jsx'
import getCurrentUser from './customhooks/getCurrentUser.jsx'
import getCreatorCourseData from './customhooks/getCreatorCourseData .jsx'
import useGetCourseData from './customhooks/useGetCourseData.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import Profile from './pages/Profile.jsx'
import EditProfile from './pages/EditProfile.jsx'
import Dashboard from './pages/Admin/DashBoard.jsx'
import Courses from './pages/Admin/Courses.jsx'
import CreateCourse from './pages/Admin/CreateCourse.jsx'
import AddCourses from './pages/Admin/AddCourses.jsx'
import CreateLecture from './pages/Admin/CreateLecture.jsx'
import EditLecture from './pages/Admin/EditLecture.jsx'
import AllCourses from './pages/Allcourses.jsx'
import ViewCourse from './pages/ViewCourse.jsx'
import ViewLecture from './pages/ViewLecture.jsx'
import SearchWithAi from './pages/SearchWithAi.jsx'
import EnrolledCourse from './pages/EnrolledCourse.jsx'
const App = () => {
  getCurrentUser()
  getCreatorCourseData()
 useGetCourseData() 

  return (
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/forgotpassword" element={<ForgotPassword/>} />
       <Route path="/profile" element={<Profile/>} />
       <Route path="/editprofile" element={<EditProfile/>} />
       <Route path="/allcourses" element={<AllCourses/>} />
       <Route path="/dashboard" element ={<Dashboard/>}/>
        <Route path="/courses" element ={<Courses/>}/>
         <Route path="/createcourses" element ={<CreateCourse/>}/>
         <Route path="/addcourses/:courseId" element={<AddCourses/>}/>
         <Route path="/createlecture/:courseId" element={<CreateLecture/>}/>
         <Route path="/enrolledcourses" element={<EnrolledCourse/>}/>
         <Route path="/editlecture/:courseId/:lectureId" element={<EditLecture/>}/>
          <Route path="/viewcourse/:courseId" element={<ViewCourse/>}/>
            <Route path='/viewlecture/:courseId' element={<ViewLecture/>}/>
             <Route path='/searchwithai' element={<SearchWithAi/>}/>
              
     </Routes>
  )
}

export default App
