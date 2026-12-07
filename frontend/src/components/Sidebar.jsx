import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {

    const menuItems = [
        { name: "Dashboard", path: "/", icon: "🏠", end: true },
        { name: "Available Courses", path: "/courses", icon: "📚" },
        { name: "Course Registration", path: "/register", icon: "📝" },
        { name: "My Registrations", path: "/my-courses", icon: "🎓" },
        { name: "Faculty", path: "/faculty", icon: "👨‍🏫" },
        { name: "Course Management", path: "/course-management", icon: "⚙️" },
        { name: "Task Management", path: "/tasks", icon: "📋" },
        { name: "Activity Feed", path: "/activity", icon: "⚡" },
        { name: "Workspace Chat", path: "/chat", icon: "💬" },
        { name: "User Management", path: "/users", icon: "👥" }
    ];

    return (
        <aside className="w-64 shrink-0 min-h-screen border-r border-slate-200 bg-white p-5 shadow-sm">

            {/* Sidebar Heading */}
            <div className="mb-8 px-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                    Main Menu
                </p>
                <div className="mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-purple-500"></div>
            </div>

            {/* Navigation */}
            <nav className="space-y-2">

                {menuItems.map((item, index) => (

                    <NavLink
                        key={index}
                        to={item.path}
                        end={item.end}
                        className={({ isActive }) =>
                            `group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
                                isActive
                                    ? "bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg shadow-blue-200"
                                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-800"
                            }`
                        }
                    >

                        <span className="text-xl transition-transform duration-300 group-hover:scale-110">
                            {item.icon}
                        </span>

                        <span>{item.name}</span>

                    </NavLink>

                ))}

            </nav>


            {/* Student Portal Card */}
            <div className="mt-12 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-100 p-4">

                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                    🎓
                </div>

                <h3 className="text-sm font-bold text-blue-950">
                    Student Portal
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-600">
                    Manage your courses, registrations and academic activities in one place.
                </p>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-blue-200">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-blue-600 to-purple-500"></div>
                </div>

            </div>

        </aside>
    );
};

export default Sidebar;