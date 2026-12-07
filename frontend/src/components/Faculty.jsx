import React from "react";

const Faculty = () => {

    const facultyMembers = [
        {
            name: "Dr. Arun Kumar",
            designation: "Professor",
            department: "Computer Science",
            email: "arun@college.edu",
            icon: "👨‍🏫",
            color: "from-blue-500 to-indigo-600"
        },
        {
            name: "Dr. Priya Sharma",
            designation: "Associate Professor",
            department: "Information Technology",
            email: "priya@college.edu",
            icon: "👩‍🏫",
            color: "from-purple-500 to-pink-500"
        },
        {
            name: "Mr. Rahul Kumar",
            designation: "Assistant Professor",
            department: "Electronics",
            email: "rahul@college.edu",
            icon: "👨‍💻",
            color: "from-emerald-500 to-teal-600"
        },
        {
            name: "Ms. Divya Raj",
            designation: "Assistant Professor",
            department: "Computer Science",
            email: "divya@college.edu",
            icon: "👩‍💻",
            color: "from-orange-400 to-red-500"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-100 p-5 md:p-8">

            {/* Page Heading */}
            <div className="mb-8">
                <p className="text-sm font-bold uppercase tracking-widest text-blue-700">
                    Academic Portal
                </p>

                <h1 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900">
                    Meet Our Faculty
                </h1>

                <p className="mt-3 text-slate-500">
                    Connect with experienced educators who guide your academic journey.
                </p>
            </div>


            {/* Faculty Banner */}
            <div className="relative mb-9 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-blue-900 to-blue-600 p-8 md:p-10 text-white shadow-xl">

                <div className="relative z-10 max-w-2xl">

                    <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wider text-blue-100">
                        OUR ACADEMIC TEAM
                    </span>

                    <h2 className="mt-5 text-2xl md:text-3xl font-bold">
                        Learn From The Best! 🎓
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-blue-100">
                        Our dedicated faculty members bring knowledge,
                        experience and guidance to help students achieve success.
                    </p>

                    <div className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white/10 px-5 py-3">

                        <span className="text-3xl font-bold">
                            {facultyMembers.length}
                        </span>

                        <span className="text-sm text-blue-100">
                            Faculty Members
                        </span>

                    </div>

                </div>

                <div className="absolute right-10 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 h-40 w-40 text-7xl lg:flex">
                    👨‍🏫
                </div>

                <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl"></div>

            </div>


            {/* Faculty Section Heading */}
            <div className="mb-6">

                <h2 className="text-xl font-bold text-slate-800">
                    Our Teaching Professionals
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Get to know the people behind your learning experience.
                </p>

            </div>


            {/* Faculty Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

                {facultyMembers.map((faculty, index) => (

                    <div
                        key={index}
                        className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                    >

                        {/* Colourful Header */}
                        <div className={`relative flex justify-center bg-gradient-to-r ${faculty.color} py-8`}>

                            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/70 bg-white/20 text-5xl shadow-lg transition duration-300 group-hover:scale-110">
                                {faculty.icon}
                            </div>

                            <div className="absolute -bottom-8 -right-5 h-24 w-24 rounded-full bg-white/10"></div>

                        </div>


                        {/* Faculty Information */}
                        <div className="p-6 pt-12 text-center">

                            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                ● Faculty Member
                            </span>

                            <h3 className="mt-4 text-xl font-bold text-slate-800">
                                {faculty.name}
                            </h3>

                            <p className="mt-2 text-sm font-semibold text-blue-700">
                                {faculty.designation}
                            </p>

                            <div className="mt-5 rounded-xl bg-slate-50 px-4 py-3">

                                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                    Department
                                </p>

                                <p className="mt-2 text-sm font-semibold text-slate-700">
                                    {faculty.department}
                                </p>

                            </div>


                            {/* Email */}
                            <div className="mt-5 border-t border-slate-100 pt-5">

                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                                    Email Address
                                </p>

                                <a
                                    href={`mailto:${faculty.email}`}
                                    className="mt-2 inline-flex items-center gap-2 break-all text-sm font-medium text-blue-700 transition hover:text-purple-700 hover:underline"
                                >
                                    ✉️ {faculty.email}
                                </a>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default Faculty;