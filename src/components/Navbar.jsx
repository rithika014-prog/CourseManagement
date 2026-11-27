import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="bg-blue-500 text-white p-4 flex flex-col md:flex-row md:justify-between md:items-center">

            <h1 className="text-xl font-bold">
                Course Registration System
            </h1>

            <div className="flex flex-wrap gap-4 mt-3 md:mt-0">

                <NavLink to="/" className="hover:text-gray-200">
                    Home
                </NavLink>

                <NavLink to="/courses" className="hover:text-gray-200">
                    Courses
                </NavLink>

                <NavLink to="/register" className="hover:text-gray-200">
                    Register
                </NavLink>

                <NavLink to="/my-courses" className="hover:text-gray-200">
                    My Courses
                </NavLink>

                <NavLink to="/faculty" className="hover:text-gray-200">
                    Faculty
                </NavLink>

            </div>

        </nav>
    )
}

export default Navbar