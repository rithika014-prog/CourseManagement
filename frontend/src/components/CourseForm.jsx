import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import courseSchema from '../lib/courseSchema'

const CourseForm = ({ addOn }) => {

    const [success, setSuccess] = useState("")

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(courseSchema)
    })

    const submit = (data) => {
        if (addOn) {
            addOn(data)
        }

        setSuccess("Course registered successfully!")
        reset()
    }

    const inputStyle = "w-full mt-2 px-4 py-3 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"

    const labelStyle = "text-sm font-semibold text-slate-700"

    return (
        <div className="min-h-screen bg-slate-100 p-6 md:p-10">

            {/* Heading */}
            <div className="mb-8">
                <p className="text-blue-700 text-sm font-semibold uppercase tracking-wider">
                    Academic Portal
                </p>

                <h1 className="text-3xl font-bold text-slate-800 mt-2">
                    Course Registration
                </h1>

                <p className="text-slate-500 mt-2">
                    Fill in the details below to register your preferred course.
                </p>
            </div>

            {/* Form Card */}
            <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">

                <div className="bg-blue-950 text-white p-6">
                    <h2 className="text-xl font-bold">
                        Course Details
                    </h2>

                    <p className="text-blue-200 text-sm mt-1">
                        Enter accurate information for course registration.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit(submit)}
                    onChange={() => setSuccess("")}
                    className="p-6 md:p-8 space-y-6"
                >

                    {/* Course Name */}
                    <div>
                        <label className={labelStyle}>
                            Course Name
                        </label>

                        <input
                            {...register("courseName")}
                            placeholder="Enter course name"
                            className={inputStyle}
                        />

                        {errors.courseName && (
                            <p className="text-red-500 text-sm mt-2">
                                {errors.courseName.message}
                            </p>
                        )}
                    </div>

                    {/* Course Code */}
                    <div>
                        <label className={labelStyle}>
                            Course Code
                        </label>

                        <input
                            {...register("courseCode")}
                            placeholder="Example: CS201"
                            className={inputStyle}
                        />

                        {errors.courseCode && (
                            <p className="text-red-500 text-sm mt-2">
                                {errors.courseCode.message}
                            </p>
                        )}
                    </div>

                    {/* Credits */}
                    <div>
                        <label className={labelStyle}>
                            Credits
                        </label>

                        <input
                            type="number"
                            {...register("credits")}
                            placeholder="Enter credits"
                            className={inputStyle}
                        />

                        {errors.credits && (
                            <p className="text-red-500 text-sm mt-2">
                                {errors.credits.message}
                            </p>
                        )}
                    </div>

                    {/* Department */}
                    <div>
                        <label className={labelStyle}>
                            Department
                        </label>

                        <select
                            {...register("department")}
                            className={inputStyle}
                        >
                            <option value="">Select Department</option>
                            <option value="IT">IT</option>
                            <option value="CSE">CSE</option>
                            <option value="ECE">ECE</option>
                            <option value="MECH">MECH</option>
                        </select>

                        {errors.department && (
                            <p className="text-red-500 text-sm mt-2">
                                {errors.department.message}
                            </p>
                        )}
                    </div>

                    {/* Success Message */}
                    {success && (
                        <div className="bg-green-100 text-green-700 p-4 rounded-xl text-sm font-medium">
                            ✓ {success}
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-blue-950 text-white py-3 rounded-xl font-semibold hover:bg-blue-800 shadow-md transition duration-300"
                    >
                        Submit Registration →
                    </button>

                </form>

            </div>

        </div>
    )
}

export default CourseForm