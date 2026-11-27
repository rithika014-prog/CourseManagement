import React from 'react';
import CourseForm from './CourseForm';

const CourseRegistration = ({ addOn }) => {
    return (
        <div>
            <h1>Course Registration</h1>
            <p>Register for your preferred courses.</p>

            <CourseForm addOn={addOn} />
        </div>
    );
};

export default CourseRegistration;