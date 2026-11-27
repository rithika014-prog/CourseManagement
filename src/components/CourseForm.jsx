import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import courseSchema from "../lib/courseSchema";

const CourseForm = ({ addOn }) => {

    const [success, setSuccess] = useState("");

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(courseSchema)
    });

    const submit = (data) => {
        addOn(data);
        setSuccess("Course added successfully!");
        reset();
    };

    const handleChange = () => {
        setSuccess("");
    };

    return (
        <div>
            <form onSubmit={handleSubmit(submit)} onChange={handleChange}>

                <input {...register("courseName")} placeholder="Enter the course name" />
                <p>{errors.courseName?.message}</p>

                <input {...register("courseCode")} placeholder="Enter the course code" />
                <p>{errors.courseCode?.message}</p>

                <input {...register("credits")} placeholder="Enter the credits" />
                <p>{errors.credits?.message}</p>

                <select {...register("department")}>
                    <option value="">Select Department</option>
                    <option value="IT">IT</option>
                    <option value="CSE">CSE</option>
                    <option value="ECE">ECE</option>
                    <option value="MECH">MECH</option>
                </select>
                <p>{errors.department?.message}</p>

                <button type="submit">Add Course</button>

                {success && <p>{success}</p>}

            </form>
        </div>
    );
};

export default CourseForm;