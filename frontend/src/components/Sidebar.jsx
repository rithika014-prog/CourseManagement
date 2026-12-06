import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {

    const linkStyle = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all duration-300 font-medium ${
            isActive
                ? 'bg-blue-900 text-white shadow-md'
                : 'text-slate-600 hover:bg-blue-100 hover:text-blue-900'
        }`

    return (
        <aside className="w-64 min-h-screen bg-slate-50 border-r border-slate-200 p-5">

            <div className="mb-8">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">
                    Main Menu
                </h2>
            </div>

            <nav>

                <NavLink to="/" end className={linkStyle}>
                    <span>🏠</span>
                    Dashboard
                </NavLink>

                <NavLink to="/courses" className={linkStyle}>
                    <span>📚</span>
                    Available Courses
                </NavLink>

                <NavLink to="/register" className={linkStyle}>
                    <span>📝</span>
                    Course Registration
                </NavLink>

                <NavLink to="/my-courses" className={linkStyle}>
                    <span>🎓</span>
                    My Registrations
                </NavLink>

                <NavLink to="/faculty" className={linkStyle}>
                    <span>👨‍🏫</span>
                    Faculty
                </NavLink>

                <NavLink to="/course-management" className={linkStyle}>
                    <span>⚙️</span>
                    Course Management
                </NavLink>

                <NavLink to="/tasks" className={linkStyle}>
                    <span>📋</span>
                    Task Management
                </NavLink>

                <NavLink to="/users" className={linkStyle}>
                    <span>👥</span>
                    User Management
                </NavLink>
            </nav>

            <div className="mt-12 rounded-xl bg-blue-50 p-4">
                <p className="text-sm font-semibold text-blue-900">
                    Student Portal
                </p>

                <p className="text-xs text-slate-500 mt-2">
                    Manage your courses and registrations in one place.
                </p>
            </div>

        </aside>
    )
}

export default Sidebar