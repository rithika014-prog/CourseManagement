import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {

    const navStyle = ({ isActive }) =>
        `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
            isActive
                ? "bg-white text-blue-950 shadow-lg"
                : "text-blue-100 hover:bg-white/10 hover:text-white"
        }`;

    return (
        <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 text-white shadow-xl">

            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 px-5 md:px-8 py-4">

                {/* Logo Section */}
                <NavLink to="/" className="flex items-center gap-3">

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl font-extrabold text-blue-950 shadow-lg">
                        C
                    </div>

                    <div>
                        <h1 className="text-xl md:text-2xl font-bold tracking-wide">
                            Course Registration
                        </h1>

                        <p className="text-xs tracking-wider text-blue-200">
                            STUDENT ACADEMIC PORTAL
                        </p>
                    </div>

                </NavLink>


                {/* Navigation Links */}
                <div className="flex flex-wrap items-center gap-2">

                    <NavLink to="/" end className={navStyle}>
                        🏠 Dashboard
                    </NavLink>

                    <NavLink to="/courses" className={navStyle}>
                        📚 Courses
                    </NavLink>

                    <NavLink to="/register" className={navStyle}>
                        📝 Register
                    </NavLink>

                    <NavLink to="/my-courses" className={navStyle}>
                        🎓 My Courses
                    </NavLink>

                    <NavLink to="/faculty" className={navStyle}>
                        👨‍🏫 Faculty
                    </NavLink>

                </div>


                {/* Profile Section */}
                <div className="hidden xl:flex items-center gap-3 border-l border-white/20 pl-5">

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-lg font-bold shadow-lg">
                        S
                    </div>

                    <div>
                        <p className="text-sm font-semibold">
                            Student Portal
                        </p>

                        <p className="text-xs text-blue-200">
                            Academic Dashboard
                        </p>
                    </div>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;