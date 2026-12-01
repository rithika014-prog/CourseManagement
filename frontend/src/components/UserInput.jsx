import React from 'react'
import { useState } from 'react'

const CourseInput = ()=> {
    const [courseName, setCourseName] = useState("");

    return (
        <div>
            <h3>Course Input</h3>
            <input 
            type='text'
            value={courseName}
            onChange={(t)=>{setCourseName(t.target.value)}}
            placeholder='please enter course name'
        />
        <p>Selected Course: {courseName}</p>
        </div>
    )
}

export default CourseInput