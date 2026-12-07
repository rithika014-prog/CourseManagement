import React from "react";
import { NavLink } from "react-router-dom";

const AvailableCourses = () => {

    const courses = [
        {
            courseName: "Full Stack Development",
            courseCode: "FSD101",
            credits: 4,
            department: "CSE",
            icon: "💻",
            description: "Learn frontend and backend web development.",
            color: "from-blue-500 to-indigo-600"
        },
        {
            courseName: "Database Management Systems",
            courseCode: "DBMS201",
            credits: 3,
            department: "IT",
            icon: "🗄️",
            description: "Understand database design and management.",
            color: "from-purple-500 to-pink-500"
        },
        {
            courseName: "Data Structures and Algorithms",
            courseCode: "DSA301",
            credits: 4,
            department: "CSE",
            icon: "📊",
            description: "Explore algorithms and efficient problem solving.",
            color: "from-emerald-500 to-teal-600"
        },
        {
            courseName: "Operating Systems",
            courseCode: "OS401",
            credits: 3,
            department: "ECE",
            icon: "⚙️",
            description: "Understand processes, memory and operating systems.",
            color: "from-orange-400 to-red-500"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-100 p-5 md:p-8">

            {/* Page Heading */}
            <div className="mb-8">
                <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
                    Academic Portal
                </p>

                <h1 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">
                    Explore Available Courses
                </h1>

                <p className="mt-3 text-slate-500">
                    Discover new opportunities, develop your skills and shape your future.
                </p>
            </div>

            {/* Banner */}
            <div className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-blue-900 to-blue-600 p-8 md:p-10 text-white shadow-xl">

                <div className="relative z-10 max-w-2xl">

                    <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wider text-blue-100">
                        LEARN • GROW • ACHIEVE
                    </span>

                    <h2 className="mt-5 text-2xl md:text-3xl font-bold">
                        Discover Your Next Learning Journey 🚀
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-blue-100">
                        Explore our courses, gain valuable knowledge and
                        build the skills needed for your future career.
                    </p>

                </div>

                <div className="absolute right-10 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 h-40 w-40 text-7xl lg:flex">
                    🎓
                </div>

                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"></div>

            </div>

            {/* Course Summary */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h2 className="text-xl font-bold text-slate-800">
                        Our Courses
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Choose a course that matches your interests.
                    </p>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white px-5 py-3 shadow-sm">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                        📚
                    </div>

                    <div>
                        <p className="text-2xl font-bold text-blue-900">
                            {courses.length}
                        </p>

                        <p className="text-xs font-medium text-slate-500">
                            Available Courses
                        </p>
                    </div>

                </div>

            </div>

            {/* Course Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                {courses.map((course, index) => (

                    <div
                        key={index}
                        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                    >

                        {/* Gradient Header */}
                        <div className={`relative overflow-hidden bg-gradient-to-r ${course.color} p-6 text-white`}>

                            <div className="relative z-10 flex items-center justify-between">

                                <div>
                                    <p className="text-xs font-semibold tracking-wider text-white/80">
                                        {course.courseCode}
                                    </p>

                                    <span className="mt-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                                        {course.department} Department
                                    </span>
                                </div>

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-4xl shadow-lg transition group-hover:scale-110">
                                    {course.icon}
                                </div>

                            </div>

                            <div className="absolute -bottom-12 -right-8 h-32 w-32 rounded-full bg-white/10"></div>

                        </div>

                        {/* Course Content */}
                        <div className="flex h-full flex-col p-6">

                            <div className="flex items-center justify-between gap-2">

                                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                    ● Available
                                </span>

                                <span className="text-xs font-medium text-slate-400">
                                    Course {index + 1}
                                </span>

                            </div>

                            <h3 className="mt-4 min-h-14 text-xl font-bold leading-7 text-slate-800">
                                {course.courseName}
                            </h3>

                            <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">
                                {course.description}
                            </p>

                            {/* Course Details */}
                            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">

                                <div>
                                    <p className="text-xs text-slate-400">
                                        Course Code
                                    </p>

                                    <p className="mt-1 font-bold text-slate-700">
                                        {course.courseCode}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="text-xs text-slate-400">
                                        Course Credits
                                    </p>

                                    <p className="mt-1 font-bold text-slate-700">
                                        {course.credits} Credits
                                    </p>
                                </div>

                            </div>

                            {/* Registration Button */}
                            <NavLink
                                to="/register"
                                className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-900 to-blue-700 py-3 font-semibold text-white shadow-md transition duration-300 hover:from-purple-700 hover:to-blue-700 hover:shadow-lg"
                            >
                                Register Now
                                <span>→</span>
                            </NavLink>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default AvailableCourses;