import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
    const navStyle = ({ isActive }) =>
        `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            isActive
                ? 'bg-white text-blue-900 shadow-md'
                : 'text-blue-100 hover:bg-blue-800 hover:text-white'
        }`

    return (
        <nav className="bg-blue-950 text-white px-6 py-4 shadow-lg">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                {/* Logo and Title */}
                <div className="flex items-center gap-3">
                    <div className="bg-white text-blue-950 h-11 w-11 rounded-xl flex items-center justify-center text-2xl font-bold">
                        C
                    </div>

                    <div>
                        <h1 className="text-xl font-bold tracking-wide">
                            Course Registration
                        </h1>
                        <p className="text-xs text-blue-200">
                            Student Academic Portal
                        </p>
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="flex flex-wrap items-center gap-2">

                    <NavLink to="/" end className={navStyle}>
                        Dashboard
                    </NavLink>

                    <NavLink to="/courses" className={navStyle}>
                        Courses
                    </NavLink>

                    <NavLink to="/register" className={navStyle}>
                        Register
                    </NavLink>

                    <NavLink to="/my-courses" className={navStyle}>
                        My Courses
                    </NavLink>

                    <NavLink to="/faculty" className={navStyle}>
                        Faculty
                    </NavLink>

                </div>

            </div>

        </nav>
    )
}

export default Navbar