import React from "react";
import { NavLink } from "react-router-dom";

const MyCourses = ({ registeredCourses = [] }) => {

    const totalCredits = registeredCourses.reduce(
        (total, course) => total + Number(course.credits || 0),
        0
    );

    const colors = [
        "from-blue-500 to-indigo-600",
        "from-purple-500 to-pink-500",
        "from-emerald-500 to-teal-600",
        "from-orange-400 to-red-500"
    ];

    return (
        <div className="min-h-screen bg-slate-100 p-5 md:p-8">

            {/* Page Heading */}
            <div className="mb-8">
                <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
                    Academic Portal
                </p>

                <h1 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">
                    My Registered Courses
                </h1>

                <p className="mt-3 text-slate-500">
                    Track your learning journey and manage your registered courses.
                </p>
            </div>


            {/* Welcome Banner */}
            <div className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-blue-900 to-blue-600 p-8 md:p-10 text-white shadow-xl">

                <div className="relative z-10 max-w-2xl">

                    <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wider text-blue-100">
                        YOUR LEARNING SPACE
                    </span>

                    <h2 className="mt-5 text-2xl md:text-3xl font-bold">
                        Keep Growing, Keep Learning! 🚀
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-blue-100">
                        Your academic journey starts here. Keep track of your
                        enrolled courses and make every credit count.
                    </p>

                </div>

                <div className="absolute right-10 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 h-40 w-40 text-7xl lg:flex">
                    🎓
                </div>

                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"></div>

            </div>


            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 mb-9">

                <div className="group rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Registered Courses
                            </p>

                            <h2 className="mt-3 text-4xl font-bold text-blue-900">
                                {registeredCourses.length}
                            </h2>

                            <p className="mt-2 text-xs text-slate-400">
                                Courses enrolled
                            </p>
                        </div>

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl transition group-hover:scale-110">
                            📚
                        </div>

                    </div>

                </div>


                <div className="group rounded-2xl border border-purple-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Total Credits
                            </p>

                            <h2 className="mt-3 text-4xl font-bold text-purple-800">
                                {totalCredits}
                            </h2>

                            <p className="mt-2 text-xs text-slate-400">
                                Credits earned through registration
                            </p>
                        </div>

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-3xl transition group-hover:scale-110">
                            🏆
                        </div>

                    </div>

                </div>

            </div>


            {/* Registered Course Heading */}
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h2 className="text-xl font-bold text-slate-800">
                        Registered Course Details
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        All your enrolled courses in one place.
                    </p>
                </div>

                {registeredCourses.length > 0 && (
                    <span className="w-fit rounded-full bg-green-100 px-4 py-2 text-xs font-bold text-green-700">
                        ● {registeredCourses.length} Active Registrations
                    </span>
                )}

            </div>


            {/* Empty State */}
            {registeredCourses.length === 0 ? (

                <div className="rounded-3xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">

                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-5xl">
                        📚
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-slate-800">
                        No Courses Registered Yet
                    </h3>

                    <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                        You haven't registered for any courses yet.
                        Explore our available courses and start your learning journey!
                    </p>

                    <NavLink
                        to="/courses"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-900 to-blue-700 px-7 py-3 font-semibold text-white shadow-md transition hover:from-purple-700 hover:to-blue-700 hover:shadow-lg"
                    >
                        Explore Courses
                        <span>→</span>
                    </NavLink>

                </div>

            ) : (

                /* Registered Courses */
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {registeredCourses.map((course, index) => (

                        <div
                            key={index}
                            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >

                            {/* Course Header */}
                            <div className={`relative overflow-hidden bg-gradient-to-r ${colors[index % colors.length]} p-6 text-white`}>

                                <div className="relative z-10 flex items-center justify-between">

                                    <div>
                                        <p className="text-xs font-semibold tracking-wider text-white/80">
                                            {course.courseCode}
                                        </p>

                                        <span className="mt-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                                            {course.department}
                                        </span>
                                    </div>

                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-4xl shadow-lg transition group-hover:scale-110">
                                        🎓
                                    </div>

                                </div>

                                <div className="absolute -bottom-12 -right-8 h-32 w-32 rounded-full bg-white/10"></div>

                            </div>


                            {/* Course Details */}
                            <div className="p-6">

                                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                    ● Registered
                                </span>

                                <h3 className="mt-5 min-h-14 text-xl font-bold leading-7 text-slate-800">
                                    {course.courseName}
                                </h3>

                                <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">
                                            Course Code
                                        </span>

                                        <span className="font-bold text-slate-800">
                                            {course.courseCode}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">
                                            Department
                                        </span>

                                        <span className="rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
                                            {course.department}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">
                                            Credits
                                        </span>

                                        <span className="font-bold text-slate-800">
                                            {course.credits} Credits
                                        </span>
                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
};

export default MyCourses;