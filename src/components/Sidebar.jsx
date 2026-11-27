import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {

  const linkStyle = ({ isActive }) =>
    `mt-3 block rounded p-2 cursor-pointer ${
      isActive ? 'bg-blue-600 text-white font-bold' : 'hover:bg-gray-300'
    }`

  return (
    <div className="w-58 min-h-screen bg-gray-200 p-5">

      <h2 className="font-bold">Menu</h2>

      <NavLink to="/" className={linkStyle}>
        Dashboard
      </NavLink>

      <NavLink to="/courses" className={linkStyle}>
        Available Courses
      </NavLink>

      <NavLink to="/register" className={linkStyle}>
        Course Registration
      </NavLink>

      <NavLink to="/my-courses" className={linkStyle}>
        My Registrations
      </NavLink>

      <NavLink to="/faculty" className={linkStyle}>
        Faculty
      </NavLink>

    </div>
  )
}

export default Sidebar