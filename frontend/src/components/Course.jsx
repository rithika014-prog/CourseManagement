import React, { useState } from 'react'
import axios from 'axios'

const allowedDomain = "http://localhost:5000"

const api = axios.create({
    baseURL: allowedDomain
})

// Domain whitelisting
api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL)

    if (url.origin !== allowedDomain) {
        throw new Error("Request to unallowed domain")
    }

    return config
})

const Course = () => {
    const [courses, setCourses] = useState([])
    const [courseName, setCourseName] = useState("")
    const [courseCode, setCourseCode] = useState("")
    const [credits, setCredits] = useState("")
    const [department, setDepartment] = useState("")
    const [message, setMessage] = useState("")
    const [editingId, setEditingId] = useState(null)

    // Get courses
    const getCourses = async () => {
        try {
            const response = await api.get("/courses")
            setCourses(response.data)
            setMessage("Courses fetched successfully!")
        } catch (error) {
            console.error("Error fetching courses:", error)
            setMessage("Unable to fetch courses. Check your backend.")
        }
    }

    // Add course
    const addCourse = async () => {
        if (!courseName || !courseCode || !credits || !department) {
            setMessage("Please fill in all the fields.")
            return
        }

        try {
            const response = await api.post("/courses", {
                courseName,
                courseCode,
                credits: Number(credits),
                department
            })

            setCourses([...courses, response.data])
            setMessage("Course added successfully!")

            setCourseName("")
            setCourseCode("")
            setCredits("")
            setDepartment("")
            setEditingId(null)
        } catch (error) {
            console.error("Error adding course:", error)
            setMessage("Unable to add course. Check your backend.")
        }
    }

    // Update course
    const updateCourse = async (id) => {
        try {
            const response = await api.put(`/courses/${id}`, {
                courseName,
                courseCode,
                credits: Number(credits),
                department
            })

            setCourses(courses.map((course) =>
                course.id === id ? response.data : course
            ))

            setMessage("Course updated successfully!")
            setCourseName("")
            setCourseCode("")
            setCredits("")
            setDepartment("")
            setEditingId(null)
        } catch (error) {
            console.error("Error updating course:", error)
            setMessage("Unable to update course. Check your backend.")
        }
    }

    const inputStyle = "w-full mt-2 px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition"

    return (
        <div className="min-h-screen bg-slate-100 p-6 md:p-8">

            {/* Heading */}
            <div className="mb-8">
                <p className="text-blue-700 text-sm font-semibold uppercase tracking-wider">
                    Academic Portal
                </p>

                <h1 className="text-3xl font-bold text-slate-800 mt-2">
                    Course Management
                </h1>

                <p className="text-slate-500 mt-2">
                    Add, view and update courses in your academic portal.
                </p>
            </div>

            {/* Summary */}
            <div className="bg-gradient-to-r from-blue-950 to-blue-700 text-white rounded-2xl p-6 mb-8 shadow-lg flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold">
                        Manage Your Courses
                    </h2>
                    <p className="text-blue-200 text-sm mt-2">
                        Keep your course information organized.
                    </p>
                </div>

                <div className="bg-white/10 rounded-xl p-4 text-center">
                    <p className="text-3xl font-bold">{courses.length}</p>
                    <p className="text-xs text-blue-200">Courses</p>
                </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">

                <div className="bg-blue-950 text-white p-6">
                    <h2 className="text-xl font-bold">
                        {editingId ? "Update Course Details" : "Add New Course"}
                    </h2>
                    <p className="text-blue-200 text-sm mt-1">
                        Enter the course information below.
                    </p>
                </div>

                <div className="p-6 md:p-8">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Course Name
                            </label>
                            <input
                                type="text"
                                placeholder="Enter course name"
                                value={courseName}
                                onChange={(e) => setCourseName(e.target.value)}
                                className={inputStyle}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Course Code
                            </label>
                            <input
                                type="text"
                                placeholder="Example: CS201"
                                value={courseCode}
                                onChange={(e) => setCourseCode(e.target.value)}
                                className={inputStyle}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Credits
                            </label>
                            <input
                                type="number"
                                placeholder="Enter credits"
                                value={credits}
                                onChange={(e) => setCredits(e.target.value)}
                                className={inputStyle}
                            />
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Department
                            </label>
                            <select
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                className={inputStyle}
                            >
                                <option value="">Select Department</option>
                                <option value="CSE">CSE</option>
                                <option value="IT">IT</option>
                                <option value="ECE">ECE</option>
                                <option value="MECH">MECH</option>
                            </select>
                        </div>

                    </div>

                    {/* Buttons */}
                    <div className="flex flex-wrap gap-4 mt-6">

                        <button
                            onClick={editingId ? () => updateCourse(editingId) : addCourse}
                            className="bg-blue-950 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
                        >
                            {editingId ? "Update Course" : "+ Add Course"}
                        </button>

                        <button
                            onClick={getCourses}
                            className="bg-slate-100 text-slate-800 px-6 py-3 rounded-xl font-semibold hover:bg-slate-200 transition"
                        >
                            ↻ Get Courses
                        </button>

                        {editingId && (
                            <button
                                onClick={() => {
                                    setCourseName("")
                                    setCourseCode("")
                                    setCredits("")
                                    setDepartment("")
                                    setEditingId(null)
                                    setMessage("")
                                }}
                                className="bg-red-100 text-red-700 px-6 py-3 rounded-xl font-semibold hover:bg-red-200 transition"
                            >
                                Cancel Edit
                            </button>
                        )}

                    </div>

                    {/* Message */}
                    {message && (
                        <p className="mt-5 p-4 rounded-xl bg-blue-50 text-blue-800 text-sm font-medium">
                            {message}
                        </p>
                    )}

                </div>
            </div>

            {/* Course List */}
            <div>
                <h2 className="text-xl font-bold text-slate-800 mb-5">
                    Course List
                </h2>

                {courses.length === 0 ? (

                    <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                        <div className="text-5xl mb-4">📚</div>
                        <h3 className="text-lg font-bold text-slate-800">
                            No Courses Available
                        </h3>
                        <p className="text-slate-500 text-sm mt-2">
                            Click Get Courses to load your course data.
                        </p>
                    </div>

                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                        {courses.map((course) => (

                            <div
                                key={course.id}
                                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition"
                            >

                                <div className="flex justify-between items-center">
                                    <div className="bg-blue-100 text-blue-800 p-3 rounded-xl text-2xl">
                                        📖
                                    </div>

                                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-2 rounded-full">
                                        Active
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold text-slate-800 mt-5">
                                    {course.courseName}
                                </h3>

                                <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">

                                    <p className="flex justify-between">
                                        <span className="text-slate-500">Course Code</span>
                                        <span className="font-semibold">{course.courseCode}</span>
                                    </p>

                                    <p className="flex justify-between">
                                        <span className="text-slate-500">Credits</span>
                                        <span className="font-semibold">{course.credits}</span>
                                    </p>

                                    <p className="flex justify-between">
                                        <span className="text-slate-500">Department</span>
                                        <span className="font-semibold">{course.department}</span>
                                    </p>

                                </div>

                                <button
                                    onClick={() => {
                                        setCourseName(course.courseName)
                                        setCourseCode(course.courseCode)
                                        setCredits(course.credits)
                                        setDepartment(course.department)
                                        setEditingId(course.id)
                                        setMessage("")
                                    }}
                                    className="w-full mt-5 bg-blue-950 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
                                >
                                    ✎ Edit Course
                                </button>

                            </div>

                        ))}

                    </div>

                )}
            </div>

        </div>
    )
}

export default Course