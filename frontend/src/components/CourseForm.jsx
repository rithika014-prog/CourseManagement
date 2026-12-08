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

    const inputStyle =
        "mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition duration-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"

    const labelStyle =
        "text-sm font-bold text-slate-700"

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/70 p-4 sm:p-6 lg:p-8">

            {/* Header */}
            <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-indigo-950 via-indigo-800 to-blue-600 p-8 text-white shadow-2xl shadow-indigo-200/60 md:p-12">

                <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"></div>

                <div className="absolute -bottom-20 right-40 h-48 w-48 rounded-full bg-blue-300/20 blur-2xl"></div>

                <div className="relative z-10">

                    <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-blue-100 backdrop-blur-md">
                        ACADEMIC PORTAL
                    </span>

                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight md:text-5xl">
                        Course Registration 🎓
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100 md:text-base">
                        Take the next step in your academic journey.
                        Register for your preferred courses and build
                        your learning experience.
                    </p>

                </div>
            </div>

            {/* Information Cards */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="group rounded-2xl border border-indigo-100 bg-white/90 p-6 shadow-lg shadow-indigo-100/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-semibold text-slate-500">
                                Registration
                            </p>

                            <h2 className="mt-2 text-xl font-extrabold text-indigo-950">
                                Easy & Simple
                            </h2>

                            <p className="mt-2 text-xs text-slate-400">
                                Complete your course details
                            </p>
                        </div>

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                            📝
                        </div>

                    </div>
                </div>

                <div className="group rounded-2xl border border-blue-100 bg-white/90 p-6 shadow-lg shadow-blue-100/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-semibold text-slate-500">
                                Academic Information
                            </p>

                            <h2 className="mt-2 text-xl font-extrabold text-blue-700">
                                Course Details
                            </h2>

                            <p className="mt-2 text-xs text-slate-400">
                                Choose your department and credits
                            </p>
                        </div>

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-3xl transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                            📚
                        </div>

                    </div>
                </div>

            </div>

            {/* Registration Form */}
            <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-slate-200/60">

                {/* Form Header */}
                <div className="bg-gradient-to-r from-indigo-950 to-blue-700 p-6 md:p-8">

                    <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl backdrop-blur-md">
                            🎓
                        </div>

                        <div>
                            <h2 className="text-xl font-extrabold text-white">
                                Course Details
                            </h2>

                            <p className="mt-1 text-sm text-blue-100">
                                Enter your preferred course information below.
                            </p>
                        </div>

                    </div>
                </div>

                {/* Form Body */}
                <form
                    onSubmit={handleSubmit(submit)}
                    onChange={() => setSuccess("")}
                    className="space-y-6 p-6 md:p-10"
                >

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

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
                                <p className="mt-2 text-sm font-medium text-red-500">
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
                                <p className="mt-2 text-sm font-medium text-red-500">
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
                                <p className="mt-2 text-sm font-medium text-red-500">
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
                                <p className="mt-2 text-sm font-medium text-red-500">
                                    {errors.department.message}
                                </p>
                            )}
                        </div>

                    </div>

                    {/* Success Message */}
                    {success && (
                        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
                            <span className="text-xl">✓</span>
                            {success}
                        </div>
                    )}

                    {/* Submit Button */}
                    <div className="border-t border-slate-100 pt-6">

                        <button
                            type="submit"
                            className="w-full rounded-xl bg-gradient-to-r from-indigo-700 to-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            Submit Registration →
                        </button>

                        <p className="mt-4 text-center text-xs text-slate-400">
                            Please verify your course details before submitting.
                        </p>

                    </div>

                </form>

            </div>

        </div>
    )
}

export default CourseForm