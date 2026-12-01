import React from 'react'
import { NavLink } from 'react-router-dom'

const DashBoard = () => {

    const stats = [
        {
            title: "Available Courses",
            value: "24",
            icon: "📚",
            color: "bg-blue-100 text-blue-700"
        },
        {
            title: "Registered Courses",
            value: "03",
            icon: "🎓",
            color: "bg-green-100 text-green-700"
        },
        {
            title: "Faculty Members",
            value: "12",
            icon: "👨‍🏫",
            color: "bg-purple-100 text-purple-700"
        },
        {
            title: "Total Credits",
            value: "12",
            icon: "⭐",
            color: "bg-orange-100 text-orange-700"
        }
    ]

    const courses = [
        {
            name: "Data Structures",
            code: "CS201",
            department: "CSE",
            credits: 4
        },
        {
            name: "Database Management",
            code: "CS202",
            department: "IT",
            credits: 3
        },
        {
            name: "Java Programming",
            code: "CS203",
            department: "CSE",
            credits: 4
        }
    ]

    return (
        <div className="flex-1 min-h-screen bg-slate-100 p-6 md:p-8">

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-950 to-blue-700 rounded-2xl p-8 text-white shadow-lg">

                <p className="text-blue-200 text-sm mb-2">
                    STUDENT ACADEMIC PORTAL
                </p>

                <h1 className="text-3xl font-bold mb-3">
                    Welcome Back! 👋
                </h1>

                <p className="text-blue-100">
                    Manage your courses, registrations and academic activities
                    from one place.
                </p>

                <NavLink
                    to="/courses"
                    className="inline-block mt-6 bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-100 transition"
                >
                    Explore Courses →
                </NavLink>

            </div>

            {/* Statistics Section */}
            <div className="mt-8">

                <h2 className="text-xl font-bold text-slate-800 mb-5">
                    Dashboard Overview
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                    {stats.map((item, index) => (

                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition duration-300 border border-slate-100"
                        >

                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${item.color}`}>
                                {item.icon}
                            </div>

                            <h3 className="text-slate-500 text-sm mt-4">
                                {item.title}
                            </h3>

                            <p className="text-3xl font-bold text-slate-800 mt-2">
                                {item.value}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

            {/* Popular Courses */}
            <div className="mt-10">

                <div className="flex justify-between items-center mb-5">

                    <h2 className="text-xl font-bold text-slate-800">
                        Popular Courses
                    </h2>

                    <NavLink
                        to="/courses"
                        className="text-blue-700 font-semibold text-sm hover:underline"
                    >
                        View All →
                    </NavLink>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition duration-300"
                        >

                            <div className="flex justify-between items-center">

                                <div className="bg-blue-100 text-blue-800 p-3 rounded-xl text-2xl">
                                    📖
                                </div>

                                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                                    Available
                                </span>

                            </div>

                            <h3 className="text-lg font-bold text-slate-800 mt-5">
                                {course.name}
                            </h3>

                            <p className="text-sm text-slate-500 mt-2">
                                Course Code: {course.code}
                            </p>

                            <div className="flex justify-between text-sm text-slate-600 mt-5 border-t pt-4">

                                <span>{course.department}</span>

                                <span>{course.credits} Credits</span>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

            {/* Quick Actions */}
            <div className="mt-10 bg-white p-6 rounded-2xl shadow-sm">

                <h2 className="text-xl font-bold text-slate-800 mb-5">
                    Quick Actions
                </h2>

                <div className="flex flex-wrap gap-4">

                    <NavLink
                        to="/register"
                        className="bg-blue-900 text-white px-5 py-3 rounded-lg hover:bg-blue-800 transition"
                    >
                        + Register for Course
                    </NavLink>

                    <NavLink
                        to="/my-courses"
                        className="bg-slate-100 text-slate-800 px-5 py-3 rounded-lg hover:bg-slate-200 transition"
                    >
                        View My Courses
                    </NavLink>

                    <NavLink
                        to="/faculty"
                        className="bg-slate-100 text-slate-800 px-5 py-3 rounded-lg hover:bg-slate-200 transition"
                    >
                        View Faculty
                    </NavLink>

                </div>

            </div>

        </div>
    )
}

export default DashBoard