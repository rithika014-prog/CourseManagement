import React, { useState } from "react";
import axios from "axios";

const allowedDomain = "http://localhost:5000";

const api = axios.create({
    baseURL: allowedDomain
});

// Domain whitelisting
api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL);

    if (url.origin !== allowedDomain) {
        throw new Error("Request to unallowed domain");
    }

    return config;
});

const Course = () => {

    const [courses, setCourses] = useState([]);
    const [courseName, setCourseName] = useState("");
    const [courseCode, setCourseCode] = useState("");
    const [credits, setCredits] = useState("");
    const [department, setDepartment] = useState("");
    const [message, setMessage] = useState("");
    const [editingId, setEditingId] = useState(null);

    const colors = [
        "from-blue-500 to-indigo-600",
        "from-purple-500 to-pink-500",
        "from-emerald-500 to-teal-600",
        "from-orange-400 to-red-500"
    ];

    // Get courses
    const getCourses = async () => {
        try {
            const response = await api.get("/courses");
            setCourses(response.data);
            setMessage("Courses fetched successfully!");
        } catch (error) {
            console.error("Error fetching courses:", error);
            setMessage("Unable to fetch courses. Check your backend.");
        }
    };

    // Add course
    const addCourse = async () => {

        if (!courseName || !courseCode || !credits || !department) {
            setMessage("Please fill in all the fields.");
            return;
        }

        try {
            const response = await api.post("/courses", {
                courseName,
                courseCode,
                credits: Number(credits),
                department
            });

            setCourses([...courses, response.data]);
            setMessage("Course added successfully!");

            setCourseName("");
            setCourseCode("");
            setCredits("");
            setDepartment("");
            setEditingId(null);

        } catch (error) {
            console.error("Error adding course:", error);
            setMessage("Unable to add course. Check your backend.");
        }
    };

    // Update course
    const updateCourse = async (id) => {

        try {
            const response = await api.put(`/courses/${id}`, {
                courseName,
                courseCode,
                credits: Number(credits),
                department
            });

            setCourses(courses.map((course) =>
                course.id === id ? response.data : course
            ));

            setMessage("Course updated successfully!");

            setCourseName("");
            setCourseCode("");
            setCredits("");
            setDepartment("");
            setEditingId(null);

        } catch (error) {
            console.error("Error updating course:", error);
            setMessage("Unable to update course. Check your backend.");
        }
    };

    // Cancel editing
    const cancelEdit = () => {
        setCourseName("");
        setCourseCode("");
        setCredits("");
        setDepartment("");
        setEditingId(null);
        setMessage("");
    };

    const inputStyle =
        "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100";

    return (

        <div className="min-h-screen bg-slate-100 p-5 md:p-8">

            {/* Page Heading */}
            <div className="mb-8">

                <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
                    Academic Portal
                </p>

                <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
                    Course Management
                </h1>

                <p className="mt-3 text-slate-500">
                    Organize, manage and update your academic courses.
                </p>

            </div>


            {/* Banner */}
            <div className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-blue-900 to-blue-600 p-8 text-white shadow-xl md:p-10">

                <div className="relative z-10 max-w-2xl">

                    <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wider text-blue-100">
                        ADMINISTRATION PANEL
                    </span>

                    <h2 className="mt-5 text-2xl font-bold md:text-3xl">
                        Manage Your Academic Courses 🚀
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-blue-100">
                        Add new courses, retrieve course information and
                        update existing academic records with ease.
                    </p>

                </div>

                <div className="absolute right-10 top-1/2 hidden h-40 w-40 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-7xl lg:flex">
                    📚
                </div>

                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"></div>

            </div>


            {/* Summary */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <h2 className="text-xl font-bold text-slate-800">
                        Course Overview
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Manage your course information from one place.
                    </p>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-white px-6 py-4 shadow-sm">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                        📖
                    </div>

                    <div>
                        <p className="text-2xl font-bold text-blue-900">
                            {courses.length}
                        </p>

                        <p className="text-xs font-medium text-slate-500">
                            Total Courses
                        </p>
                    </div>

                </div>

            </div>


            {/* Course Form */}
            <div className="mb-9 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="bg-gradient-to-r from-blue-950 to-blue-700 p-6 text-white">

                    <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-2xl">
                            {editingId ? "✏️" : "➕"}
                        </div>

                        <div>
                            <h2 className="text-xl font-bold">
                                {editingId ? "Update Course Details" : "Add New Course"}
                            </h2>

                            <p className="mt-1 text-sm text-blue-200">
                                {editingId
                                    ? "Modify the selected course information."
                                    : "Enter the details to create a new course."
                                }
                            </p>
                        </div>

                    </div>

                </div>


                <div className="p-6 md:p-8">

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                        {/* Course Name */}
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


                        {/* Course Code */}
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


                        {/* Credits */}
                        <div>
                            <label className="text-sm font-semibold text-slate-700">
                                Credits
                            </label>

                            <input
                                type="number"
                                min="1"
                                placeholder="Enter credits"
                                value={credits}
                                onChange={(e) => setCredits(e.target.value)}
                                className={inputStyle}
                            />
                        </div>


                        {/* Department */}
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
                    <div className="mt-7 flex flex-wrap gap-3">

                        <button
                            onClick={
                                editingId
                                    ? () => updateCourse(editingId)
                                    : addCourse
                            }
                            className="rounded-xl bg-gradient-to-r from-blue-900 to-blue-700 px-7 py-3 font-semibold text-white shadow-md transition hover:from-purple-700 hover:to-blue-700 hover:shadow-lg"
                        >
                            {editingId ? "✓ Update Course" : "+ Add Course"}
                        </button>


                        <button
                            onClick={getCourses}
                            className="rounded-xl border border-blue-200 bg-blue-50 px-7 py-3 font-semibold text-blue-800 transition hover:bg-blue-100"
                        >
                            ↻ Get Courses
                        </button>


                        {editingId && (

                            <button
                                onClick={cancelEdit}
                                className="rounded-xl bg-red-50 px-7 py-3 font-semibold text-red-700 transition hover:bg-red-100"
                            >
                                ✕ Cancel Edit
                            </button>

                        )}

                    </div>


                    {/* Message */}
                    {message && (

                        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm font-medium text-blue-800">
                            {message}
                        </div>

                    )}

                </div>

            </div>


            {/* Course List */}
            <div>

                <div className="mb-6">

                    <h2 className="text-xl font-bold text-slate-800">
                        Course List
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        View and edit your available academic courses.
                    </p>

                </div>


                {courses.length === 0 ? (

                    <div className="rounded-3xl border border-slate-200 bg-white px-6 py-14 text-center shadow-sm">

                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-5xl">
                            📚
                        </div>

                        <h3 className="mt-6 text-xl font-bold text-slate-800">
                            No Courses Available
                        </h3>

                        <p className="mt-3 text-sm text-slate-500">
                            Click Get Courses to load your course data.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {courses.map((course, index) => (

                            <div
                                key={course.id}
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
                                            📖
                                        </div>

                                    </div>

                                    <div className="absolute -bottom-12 -right-8 h-32 w-32 rounded-full bg-white/10"></div>

                                </div>


                                {/* Course Details */}
                                <div className="p-6">

                                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                        ● Active
                                    </span>

                                    <h3 className="mt-4 min-h-14 text-xl font-bold leading-7 text-slate-800">
                                        {course.courseName}
                                    </h3>

                                    <div className="mt-5 space-y-4 border-t border-slate-100 pt-5 text-sm">

                                        <div className="flex justify-between">
                                            <span className="text-slate-500">
                                                Course Code
                                            </span>

                                            <span className="font-bold text-slate-800">
                                                {course.courseCode}
                                            </span>
                                        </div>

                                        <div className="flex justify-between">
                                            <span className="text-slate-500">
                                                Credits
                                            </span>

                                            <span className="font-bold text-slate-800">
                                                {course.credits}
                                            </span>
                                        </div>

                                        <div className="flex justify-between">
                                            <span className="text-slate-500">
                                                Department
                                            </span>

                                            <span className="font-bold text-slate-800">
                                                {course.department}
                                            </span>
                                        </div>

                                    </div>


                                    {/* Edit Button */}
                                    <button
                                        onClick={() => {
                                            setCourseName(course.courseName);
                                            setCourseCode(course.courseCode);
                                            setCredits(course.credits);
                                            setDepartment(course.department);
                                            setEditingId(course.id);
                                            setMessage("");
                                        }}
                                        className="mt-6 w-full rounded-xl bg-gradient-to-r from-blue-900 to-blue-700 py-3 font-semibold text-white shadow-md transition hover:from-purple-700 hover:to-blue-700 hover:shadow-lg"
                                    >
                                        ✎ Edit Course
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default Course;