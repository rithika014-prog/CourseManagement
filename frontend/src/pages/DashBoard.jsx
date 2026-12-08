import React from "react";
import { NavLink } from "react-router-dom";

const DashBoard = () => {

    const stats = [
        {
            title: "Available Courses",
            value: "24",
            icon: "📚",
            color: "bg-blue-100",
            text: "text-blue-600",
            border: "border-blue-500"
        },
        {
            title: "Registered Courses",
            value: "03",
            icon: "🎓",
            color: "bg-emerald-100",
            text: "text-emerald-600",
            border: "border-emerald-500"
        },
        {
            title: "Faculty Members",
            value: "12",
            icon: "👨‍🏫",
            color: "bg-purple-100",
            text: "text-purple-600",
            border: "border-purple-500"
        },
        {
            title: "Total Credits",
            value: "12",
            icon: "⭐",
            color: "bg-orange-100",
            text: "text-orange-600",
            border: "border-orange-500"
        }
    ];

    const courses = [
        {
            name: "Data Structures",
            code: "CS201",
            department: "CSE",
            credits: 4,
            icon: "💻",
            color: "from-blue-500 to-indigo-600"
        },
        {
            name: "Database Management",
            code: "CS202",
            department: "IT",
            credits: 3,
            icon: "🗄️",
            color: "from-purple-500 to-pink-500"
        },
        {
            name: "Java Programming",
            code: "CS203",
            department: "CSE",
            credits: 4,
            icon: "☕",
            color: "from-orange-400 to-red-500"
        }
    ];

    const actions = [
        {
            title: "Register for Courses",
            description: "Explore and register for available courses.",
            icon: "📝",
            link: "/register",
            color: "bg-blue-50",
            text: "text-blue-700"
        },
        {
            title: "My Registrations",
            description: "View your registered courses.",
            icon: "🎓",
            link: "/my-courses",
            color: "bg-purple-50",
            text: "text-purple-700"
        },
        {
            title: "Explore Faculty",
            description: "Discover faculty members and departments.",
            icon: "👨‍🏫",
            link: "/faculty",
            color: "bg-emerald-50",
            text: "text-emerald-700"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/70 p-4 sm:p-6 lg:p-8">

            {/* Welcome Banner */}
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-950 via-indigo-800 to-blue-600 p-8 md:p-12 text-white shadow-2xl shadow-indigo-200/60">

                <div className="relative z-10 max-w-2xl">

                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold tracking-widest text-blue-100 backdrop-blur-md">
                        STUDENT ACADEMIC PORTAL
                    </span>

                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
                        Welcome Back! 👋
                    </h1>

                    <p className="mt-4 text-sm md:text-base leading-7 text-blue-100">
                        Your academic journey starts here. Manage your courses,
                        registrations and learning activities all in one place.
                    </p>

                    <NavLink
                        to="/courses"
                        className="inline-flex items-center gap-2 mt-7 rounded-xl bg-white px-6 py-3 font-semibold text-blue-900 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                    >
                        Explore Courses
                        <span>→</span>
                    </NavLink>

                </div>

                {/* Decorative Illustration */}
                <div className="absolute right-10 top-1/2 hidden -translate-y-1/2 lg:flex h-48 w-48 items-center justify-center rounded-full border border-white/20 bg-white/10 text-8xl shadow-2xl">
                    🎓
                </div>

                <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl"></div>

                <div className="absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-purple-400/20 blur-3xl"></div>

            </div>


            {/* Statistics */}
            <section className="mt-9">

                <div className="mb-5 flex items-center justify-between">

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Dashboard Overview
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Your academic summary at a glance
                        </p>
                    </div>

                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                    {stats.map((item, index) => (

                        <div
                            key={index}
                            className={`group rounded-2xl border ${item.border} border-opacity-30 bg-white/90 p-6 shadow-md shadow-slate-200/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-100`} 
                        >

                            <div className="flex items-center justify-between">

                                <div>
                                    <p className="text-sm font-medium text-slate-500">
                                        {item.title}
                                    </p>

                                    <h3 className="mt-3 text-4xl font-extrabold tracking-tight text-slate-800">
                                        {item.value}
                                    </h3>
                                </div>

                                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.color} text-3xl shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}>
                                    {item.icon}
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* Popular Courses */}
            <section className="mt-10">

                <div className="mb-6 flex items-center justify-between">

                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Popular Courses
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Discover your learning opportunities
                        </p>
                    </div>

                    <NavLink
                        to="/courses"
                        className="text-sm font-semibold text-blue-700 transition hover:text-purple-700"
                    >
                        View All →
                    </NavLink>

                </div>


                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                    {courses.map((course, index) => (

                        <div
                            key={index}
                            className="group overflow-hidden rounded-3xl border border-white/80 bg-white shadow-lg shadow-slate-200/50 transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl hover:shadow-indigo-200/60"
                        >

                            {/* Course Header */}
                            <div className={`relative flex items-center justify-between overflow-hidden bg-gradient-to-br ${course.color} p-7 text-white`}>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
                                        {course.code}
                                    </p>

                                    <h3 className="mt-2 text-xl font-bold">
                                        {course.name}
                                    </h3>
                                </div>

                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/20 text-4xl shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                                    {course.icon}
                                </div>

                            </div>


                            {/* Course Details */}
                            <div className="p-6">

                                <div className="flex items-center justify-between">

                                    <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
                                        {course.department}
                                    </span>

                                    <span className="text-sm font-medium text-slate-600">
                                        {course.credits} Credits
                                    </span>

                                </div>

                                <NavLink
                                    to="/courses"
                                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 py-3 text-sm font-semibold text-slate-700 transition hover:bg-blue-600 hover:text-white"
                                >
                                    Explore Course →
                                </NavLink>

                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* Quick Actions */}
            <section className="mt-10">

                <div className="mb-6">
                    <h2 className="text-xl font-bold text-slate-800">
                        Quick Actions
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Access your academic activities quickly
                    </p>
                </div>


                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                    {actions.map((action, index) => (

                        <NavLink
                            key={index}
                            to={action.link}
                            className="group flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >

                            <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${action.color} text-3xl transition group-hover:scale-110`}>
                                {action.icon}
                            </div>

                            <div>
                                <h3 className={`font-bold text-slate-800 transition group-hover:${action.text}`}>
                                    {action.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    {action.description}
                                </p>

                                <p className="mt-3 text-sm font-semibold text-blue-600">
                                    Open →
                                </p>
                            </div>

                        </NavLink>

                    ))}

                </div>

            </section>

        </div>
    );
};

export default DashBoard;