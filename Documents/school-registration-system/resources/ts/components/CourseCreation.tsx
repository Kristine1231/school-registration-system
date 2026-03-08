import "../../css/app.css";
import React from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { useState } from "react";

 interface SignupFormStaff {
        name: string;
        email: string;
        password: string;
        password_confirmation: string;
    }

interface Course {
  id: number;
  course: string;

}

interface CourseCreationProps {
    fetchCourses: () => void;
    closeModal: () => void; 
}


export default function CourseCreation ({ fetchCourses, closeModal }: CourseCreationProps) {
    const [courses, setCourses] = useState<string[]>([""]);
    const [coursesList, setCoursesList] = useState<Course[]>([]);

    const handleSubmitStaff = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await axios.post("/api/courses", 
                { courses},
                {headers: {
                    Authorization: "Bearer " + localStorage.getItem('token'),
                    Accept: "application/json"
                }}
            
            );

            setCourses([""]);
            fetchCourses();
            closeModal(); 
        } catch (err) {
            console.error(err);
        }
        };

    const addCourseField = () => {
    setCourses([...courses, ""]);
    };

    const handleCourseChange = (index: number, value: string) => {
    const updatedCourses = [...courses];
    updatedCourses[index] = value;
    setCourses(updatedCourses);
    };


    return(
        <div className="mx-auto p-[25px] border border-gray rounded-[5px]">

           <form onSubmit={handleSubmitStaff} className="grid text-white">
            {courses.map((course, index) => (
                <div key={index} className="flex items-center mb-2 gap-2">
                <input
                    type="text"
                    placeholder="Add Course.."
                    value={course}
                    onChange={(e) => handleCourseChange(index, e.target.value)}
                    className="p-2 rounded border border-gray-300 text-black flex-1"
                />
                {courses.length > 1 && (
                    <button
                    type="button"
                    className="text-gray-500 hover:text-black px-2 py-1 border rounded"
                    onClick={() => {
                        const newCourses = courses.filter((_, i) => i !== index);
                        setCourses(newCourses);
                    }}
                    >
                    ✕
                    </button>
                )}
                </div>
            ))}

            <button
                type="button"
                onClick={() => setCourses([...courses, ""])}
                className="bg-green-500 text-white px-3 py-1 rounded w-fit mt-2"
            >
                + Add More
            </button>

            <button
                type="submit"
                className="mt-3 bg-[#fcc990] text-[#2c60d1] font-bold py-2 px-4 rounded hover:bg-[#e6b87c] w-min ml-auto"
            >
                Create
            </button>
            </form>
            </div>
    );
}

function closeModal() {
    throw new Error("Function not implemented.");
}
