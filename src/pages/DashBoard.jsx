import CourseCard from '../components/CourseCard'
import React from 'react'

const DashBoard = () => {
  return (
    <div className="flex-1 bg-gray-100 p-6">
      <h2 className="mb-5 text-2xl font-bold">
        Dashboard
      </h2>
      <div className="grid grid-cols-3 shadow">
      <CourseCard 
      courseName="Data Structures"
      courseCode="CS201"
      />
      <CourseCard 
      courseName="Database Management"
      courseCode="CS202"
      />
      <CourseCard 
      courseName="Java Programming"
      courseCode="CS203"
      />
      </div>
    </div>
  )
}

export default DashBoard