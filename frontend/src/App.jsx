import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'

import DashBoard from './pages/DashBoard'
import AvailableCourses from './components/AvailableCourses'
import CourseRegistration from './components/CourseRegistration'
import MyCourses from './components/MyCourses'
import Faculty from './components/Faculty'
import Course from './components/Course'
import ErrorBoundary from './components/ErrorBoundary'
import TaskManagement from './pages/Tasks/TaskManagement'
import UserManagement from './pages/Users/UserManagement'
import Login from './pages/Login'
import Register from './pages/Register'
import ActivityFeed from './components/ActivityFeed'
import Chat from './components/Chat'

const App = () => {

  const [registeredCourses, setRegisteredCourses] = useState([])

  const addOn = (data) => {
    setRegisteredCourses((prev) => [...prev, data])
  }

  return (
    <BrowserRouter>
      <Navbar />

      <div className="flex">
        <Sidebar />

        <div className="flex-1">
          <ErrorBoundary>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Register />} />
              <Route path="/" element={<DashBoard />} />

              <Route path="/courses" element={<AvailableCourses />} />

              <Route
                path="/register"
                element={<CourseRegistration addOn={addOn} />}
              />

              <Route
                path="/my-courses"
                element={<MyCourses registeredCourses={registeredCourses} />}
              />

              <Route path="/faculty" element={<Faculty />} />
              <Route path="/course-management" element={<Course />} />
              <Route path="/tasks" element={<TaskManagement />} />
              <Route path="/activity" element={<ActivityFeed />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/users" element={<UserManagement />} />
            </Routes>
          </ErrorBoundary>
        </div>
      </div>

      <Footer />
    </BrowserRouter>
  )
}

export default App