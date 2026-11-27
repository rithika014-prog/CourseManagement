import React from 'react';

const AvailableCourses = () => {

    const courses = [
        {
            courseName: "Full Stack Development",
            courseCode: "FSD101",
            credits: 4,
            department: "CSE"
        },
        {
            courseName: "Database Management Systems",
            courseCode: "DBMS201",
            credits: 3,
            department: "IT"
        },
        {
            courseName: "Data Structures and Algorithms",
            courseCode: "DSA301",
            credits: 4,
            department: "CSE"
        },
        {
            courseName: "Operating Systems",
            courseCode: "OS401",
            credits: 3,
            department: "ECE"
        }
    ];

    return (
        <div>
            <h1>Available Courses</h1>

            {courses.map((course, index) => (
                <div key={index}>
                    <h2>{course.courseName}</h2>
                    <p>Course Code: {course.courseCode}</p>
                    <p>Credits: {course.credits}</p>
                    <p>Department: {course.department}</p>
                    <hr />
                </div>
            ))}

        </div>
    );
};

export default AvailableCourses;