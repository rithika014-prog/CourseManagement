import React from 'react'
import { NavLink } from 'react-router-dom'

const AvailableCourses = () => {

    const courses = [
        {
            courseName: "Full Stack Development",
            courseCode: "FSD101",
            credits: 4,
            department: "CSE",
            icon: "💻",
            description: "Learn frontend and backend web development."
        },
        {
            courseName: "Database Management Systems",
            courseCode: "DBMS201",
            credits: 3,
            department: "IT",
            icon: "🗄️",
            description: "Understand database design and management."
        },
        {
            courseName: "Data Structures and Algorithms",
            courseCode: "DSA301",
            credits: 4,
            department: "CSE",
            icon: "📊",
            description: "Explore algorithms and efficient problem solving."
        },
        {
            courseName: "Operating Systems",
            courseCode: "OS401",
            credits: 3,
            department: "ECE",
            icon: "⚙️",
            description: "Understand processes, memory and operating systems."
        }
    ]

    return (
        <div className="min-h-screen bg-slate-100 p-6 md:p-8">

            {/* Heading */}
            <div className="mb-8">
                <p className="text-blue-700 text-sm font-semibold uppercase tracking-wider">
                    Academic Portal
                </p>

                <h1 className="text-3xl font-bold text-slate-800 mt-2">
                    Available Courses
                </h1>

                <p className="text-slate-500 mt-2">
                    Explore courses and choose the ones that match your interests.
                </p>
            </div>

            {/* Course Count */}
            <div className="bg-blue-950 text-white p-6 rounded-2xl mb-8 shadow-lg flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold">
                        Discover Your Next Course
                    </h2>
                    <p className="text-blue-200 text-sm mt-2">
                        Expand your knowledge and build new skills.
                    </p>
                </div>

                <div className="text-center bg-white/10 rounded-xl p-4">
                    <p className="text-3xl font-bold">{courses.length}</p>
                    <p className="text-xs text-blue-200">Courses</p>
                </div>
            </div>

            {/* Course Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                {courses.map((course, index) => (

                    <div
                        key={index}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                    >

                        <div className="flex justify-between items-center">

                            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-3xl">
                                {course.icon}
                            </div>

                            <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-2 rounded-full">
                                Available
                            </span>

                        </div>

                        <h2 className="text-xl font-bold text-slate-800 mt-5">
                            {course.courseName}
                        </h2>

                        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                            {course.description}
                        </p>

                        <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Course Code</span>
                                <span className="font-semibold text-slate-800">
                                    {course.courseCode}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Department</span>
                                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                                    {course.department}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Credits</span>
                                <span className="font-semibold text-slate-800">
                                    {course.credits} Credits
                                </span>
                            </div>

                        </div>

                        <NavLink
                            to="/register"
                            className="block text-center mt-6 bg-blue-950 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
                        >
                            Register Now →
                        </NavLink>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default AvailableCourses