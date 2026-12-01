import React from 'react'
import { NavLink } from 'react-router-dom'

const MyCourses = ({ registeredCourses = [] }) => {

    const totalCredits = registeredCourses.reduce(
        (total, course) => total + Number(course.credits || 0),
        0
    )

    return (
        <div className="min-h-screen bg-slate-100 p-6 md:p-8">

            {/* Heading */}
            <div className="mb-8">
                <p className="text-blue-700 text-sm font-semibold uppercase tracking-wider">
                    Academic Portal
                </p>

                <h1 className="text-3xl font-bold text-slate-800 mt-2">
                    My Registrations
                </h1>

                <p className="text-slate-500 mt-2">
                    View and manage the courses you have registered for.
                </p>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

                <div className="bg-blue-950 text-white p-6 rounded-2xl shadow-lg">
                    <p className="text-blue-200 text-sm">Registered Courses</p>
                    <h2 className="text-4xl font-bold mt-3">
                        {registeredCourses.length}
                    </h2>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <p className="text-slate-500 text-sm">Total Credits</p>
                    <h2 className="text-4xl font-bold text-slate-800 mt-3">
                        {totalCredits}
                    </h2>
                </div>

            </div>

            {/* Registered Courses */}
            <h2 className="text-xl font-bold text-slate-800 mb-5">
                Registered Course Details
            </h2>

            {registeredCourses.length === 0 ? (

                <div className="bg-white rounded-2xl p-10 text-center shadow-sm border border-slate-200">

                    <div className="text-5xl mb-4">📚</div>

                    <h3 className="text-xl font-bold text-slate-800">
                        No Courses Registered Yet
                    </h3>

                    <p className="text-slate-500 mt-2">
                        Explore available courses and register for your favourites.
                    </p>

                    <NavLink
                        to="/courses"
                        className="inline-block mt-6 bg-blue-950 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
                    >
                        Explore Courses →
                    </NavLink>

                </div>

            ) : (

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                    {registeredCourses.map((course, index) => (

                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition duration-300"
                        >

                            <div className="flex justify-between items-center">
                                <div className="bg-blue-100 text-blue-800 p-3 rounded-xl text-2xl">
                                    🎓
                                </div>

                                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-2 rounded-full">
                                    Registered
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-slate-800 mt-5">
                                {course.courseName}
                            </h3>

                            <div className="mt-5 space-y-3 border-t border-slate-100 pt-4">

                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Course Code</span>
                                    <span className="font-semibold text-slate-800">
                                        {course.courseCode}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Department</span>
                                    <span className="font-semibold text-slate-800">
                                        {course.department}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Credits</span>
                                    <span className="font-semibold text-slate-800">
                                        {course.credits}
                                    </span>
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    )
}

export default MyCourses