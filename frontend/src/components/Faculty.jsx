import React from 'react'

const Faculty = () => {

    const facultyMembers = [
        {
            name: "Dr. Arun Kumar",
            designation: "Professor",
            department: "Computer Science",
            email: "arun@college.edu",
            icon: "👨‍🏫"
        },
        {
            name: "Dr. Priya Sharma",
            designation: "Associate Professor",
            department: "Information Technology",
            email: "priya@college.edu",
            icon: "👩‍🏫"
        },
        {
            name: "Mr. Rahul Kumar",
            designation: "Assistant Professor",
            department: "Electronics",
            email: "rahul@college.edu",
            icon: "👨‍💻"
        },
        {
            name: "Ms. Divya Raj",
            designation: "Assistant Professor",
            department: "Computer Science",
            email: "divya@college.edu",
            icon: "👩‍💻"
        }
    ]

    return (
        <div className="min-h-screen bg-slate-100 p-6 md:p-8">

            {/* Heading */}
            <div className="mb-8">
                <p className="text-blue-700 text-sm font-semibold uppercase tracking-wider">
                    Academic Portal
                </p>

                <h1 className="text-3xl font-bold text-slate-800 mt-2">
                    Faculty Directory
                </h1>

                <p className="text-slate-500 mt-2">
                    Meet our faculty members and explore their departments.
                </p>
            </div>

            {/* Faculty Summary */}
            <div className="bg-gradient-to-r from-blue-950 to-blue-700 text-white rounded-2xl p-7 mb-8 shadow-lg">
                <h2 className="text-2xl font-bold">
                    Our Teaching Faculty
                </h2>

                <p className="text-blue-200 mt-2">
                    Learn from experienced educators and academic professionals.
                </p>

                <div className="mt-5 text-4xl font-bold">
                    {facultyMembers.length}
                    <span className="text-sm font-normal text-blue-200 ml-2">
                        Faculty Members
                    </span>
                </div>
            </div>

            {/* Faculty Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

                {facultyMembers.map((faculty, index) => (

                    <div
                        key={index}
                        className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                    >

                        <div className="flex flex-col items-center text-center">

                            <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center text-5xl">
                                {faculty.icon}
                            </div>

                            <h2 className="text-xl font-bold text-slate-800 mt-5">
                                {faculty.name}
                            </h2>

                            <p className="text-blue-700 text-sm font-semibold mt-2">
                                {faculty.designation}
                            </p>

                            <span className="bg-blue-50 text-blue-800 px-4 py-2 rounded-full text-xs font-semibold mt-4">
                                {faculty.department}
                            </span>

                            <div className="w-full border-t border-slate-100 mt-6 pt-5">

                                <p className="text-sm text-slate-500">
                                    Email Address
                                </p>

                                <a
                                    href={`mailto:${faculty.email}`}
                                    className="text-blue-700 font-medium text-sm mt-2 inline-block hover:underline break-all"
                                >
                                    {faculty.email}
                                </a>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    )
}

export default Faculty