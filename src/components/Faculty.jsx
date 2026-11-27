import React from 'react';

const Faculty = () => {

    const facultyMembers = [
        {
            name: "Dr. Arun Kumar",
            department: "CSE",
            subject: "Full Stack Development",
            email: "arun@college.edu"
        },
        {
            name: "Dr. Priya",
            department: "IT",
            subject: "Database Management Systems",
            email: "priya@college.edu"
        },
        {
            name: "Mr. Karthik",
            department: "CSE",
            subject: "Data Structures and Algorithms",
            email: "karthik@college.edu"
        },
        {
            name: "Mrs. Divya",
            department: "ECE",
            subject: "Operating Systems",
            email: "divya@college.edu"
        }
    ];

    return (
        <div>
            <h1>Faculty Details</h1>

            {facultyMembers.map((faculty, index) => (
                <div key={index}>
                    <h2>{faculty.name}</h2>
                    <p>Department: {faculty.department}</p>
                    <p>Subject: {faculty.subject}</p>
                    <p>Email: {faculty.email}</p>
                    <hr />
                </div>
            ))}

        </div>
    );
};

export default Faculty;