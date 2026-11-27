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
          <Routes>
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
          </Routes>
        </div>
      </div>

      <Footer />
    </BrowserRouter>
  )
}

export default App