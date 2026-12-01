import React from 'react'

const CourseCard = (props) => {
  return (
    <div>
      <h2 className="text-lg font-bold">
        {props.courseName}
      </h2>
      <p className="mt-2 text-3xl text-blue-600">
        {props.courseCode}
      </p>
    </div>
  )
}

export default CourseCard 