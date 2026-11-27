import React from 'react';

const MyCourses = ({ registeredCourses }) => {

    return (
        <div>
            <h1>My Registered Courses</h1>

            {registeredCourses.length === 0 ? (
                <p>You have not registered for any courses yet.</p>
            ) : (
                registeredCourses.map((course, index) => (
                    <div key={index}>
                        <h2>{course.courseName}</h2>
                        <p>Course Code: {course.courseCode}</p>
                        <p>Credits: {course.credits}</p>
                        <p>Department: {course.department}</p>
                        <hr />
                    </div>
                ))
            )}

        </div>
    );
};

export default MyCourses;