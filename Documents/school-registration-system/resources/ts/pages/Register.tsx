import "../../css/app.css";
import React, { useEffect, useState } from "react";

    
export default function Register() {
    const [showMessage, setShowMessage] = useState(false);
    const [emailError, setEmailError] = useState(false);
    const [showThankYouMessage, setShowThankYouMessage] = useState(false);
    const [coursesList, setCoursesList] = useState<{ id: Number, course: string }[]>([]);

    interface SignupForm {
        first_name: string;
        last_name: string;
        middle_name?: string;
        email: string;
        relationship: string;
        contact_number: string;
        student_first_name: string;
        student_last_name: string;
        student_middle_name?: string;
        date_of_birth: string;
        course: string;
    }

    const [formData, setFormData] = useState<SignupForm>({
        first_name: "",
        last_name: "",
        middle_name: "",
        email: "",
        relationship: "",
        contact_number: "",
        student_first_name: "",
        student_last_name: "",
        student_middle_name: "",
        date_of_birth: "",
        course: ""
    });

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await fetch("/api/courses", {
                    headers: {
                        Accept: "application/json",
                        
                    },
                });
                const data = await res.json();
                setCoursesList(data); // assuming API returns [{id, course}, ...]
            } catch (err) {
                console.error("Failed to fetch courses:", err);
            }
        };

        fetchCourses();
    }, []);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formElement = e.currentTarget;

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
       
        fetch("/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "X-CSRF-TOKEN": (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement).content
            },
            body: JSON.stringify(data),
        })
            .then(async (res) => {
                const responseData = await res.json();

                if (res.ok) {
                     setShowThankYouMessage(true);
                return;
                }

                if (res.status === 422) {
                    if (responseData.errors?.email) {
                            setEmailError(true);

                            setTimeout(() => {
                                setEmailError(false);
                            }, 3000);
                        }
                    }
                
                throw new Error("Network response was not ok");
            })
            .then((data) => console.log("Success:", data))
            .catch((err) => console.error("Error:", err));

    };

    useEffect(() => {
        const handleClick = () => {
            if (emailError) {
                setEmailError(false);
            }
            if (showMessage) {
                setShowMessage(false);
            }
        };

        document.addEventListener("click", handleClick);

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, [emailError, showMessage]);

  

    return (
        
        <div className="fixed inset-0 p-[5vh] bg-gradient-to-b from-[#2c60d1] to-[#27a9fe] p-[5vh]">
        {showThankYouMessage ? (
            <div>
                <div className="text-center mt-[7vh]">
            <h1 className="text-[35px] font-bold mb-6 text-[#fcc990] pt-[40px]">Thank you for your Application!</h1>
            
            </div>
            <div className="fixed inset-0 grid items-center justify-center text-center bg-[#2c60d1] w-[400px] h-[100px] m-auto rounded-md shadow-2xl p-[10px] transition-opacity duration-500">
                    <p className="text-white font-bold">
                        Registration Successful! <br />
                        Check your email for application status updates.
                    </p>
                    
                </div>
                </div>
                 ) : (
        <div>
            <div className="text-center mt-[7vh]">
            <h1 className="text-[35px] font-bold mb-6 text-[#fcc990]">School Registration Form</h1>
            </div>
        
        
        <div className="w-1/2 mx-auto p-[25px] border border-gray-300 rounded-[5px]">
                
            <form onSubmit={handleSubmit} className="space-y-2 columns-2 text-white mt-[0vh]" >
                <div className="flex flex-col">
                    <h3 className="font-bold text-[#fcc990] text-[24px]">Guardian</h3>
                </div>

                <div className="flex flex-col">
                    <label htmlFor="first_name" className="mb-1 font-medium">First Name</label>
                    <input type="text" id="first_name" name="first_name" value={formData.first_name} onChange={(e) => setFormData({...formData, first_name: e.target.value})} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">     
                    <label htmlFor="last_name">Last Name:</label>
                    <input type="text" id="last_name" name="last_name" value={formData.last_name} onChange={(e) => setFormData({...formData, last_name: e.target.value})} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="middle_name">Middle Name:</label>
                    <input type="text" id="middle_name" name="middle_name" value={formData.middle_name} onChange={(e) => setFormData({...formData, middle_name: e.target.value})} className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="relationship">Relationship:</label>
                    <input type="text" id="relationship" name="relationship" value={formData.relationship} onChange={(e) => setFormData({...formData, relationship: e.target.value})} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="contact_number">Contact Number:</label>
                    <input type="text" id="contact_number" name="contact_number" value={formData.contact_number} onChange={(e) => setFormData({...formData, contact_number: e.target.value})} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <h3 className="font-bold text-[#fcc990] text-[24px]">Student Information</h3>
                </div>

                 <div className="flex flex-col">
                    <label htmlFor="student_first_name" >First Name</label>
                    <input type="text" id="student_first_name" name="student_first_name" value={formData.student_first_name} onChange={(e) => setFormData({...formData, student_first_name: e.target.value})} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="student_last_name" >Last Name</label>
                    <input type="text" id="student_last_name" name="student_last_name" value={formData.student_last_name} onChange={(e) => setFormData({...formData, student_last_name: e.target.value})} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="student_middle_name">Middle Name</label>
                    <input type="text" id="student_middle_name" name="student_middle_name" value={formData.student_middle_name} onChange={(e) => setFormData({...formData, student_middle_name: e.target.value})} className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="date_of_birth" >Date of birth:</label>
                    <input type="date" id="date_of_birth" name="date_of_birth" value={formData.date_of_birth} onChange={(e) => setFormData({...formData, date_of_birth: e.target.value})} required className="p-2 rounded border border-gray-300 text-black" />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="course">Course:</label>
                    <select
                        id="course"
                        name="course"
                        value={formData.course}
                        onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                        required
                        className="p-2 rounded border border-gray-300 text-black"
                    >
                        <option value="">Select a course</option>
                        {coursesList.map((course) => (
                            <option value={course.course}>
                                {course.course}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="flex flex-col">
                    <button className="bg-[#2c60d1] hover:bg-gray-700 text-white p-2 rounded border border-300 text-black mt-[25px] w-[200px] m-auto" type="submit" >Register</button>
                </div>
          </form>
        </div>
        </div>

        )}
         

           
                

           {emailError && (
                <div className="fixed inset-0 grid items-center justify-center text-center bg-red-500 w-[400px] h-[100px] m-auto rounded-md shadow-2xl p-[10px] transition-opacity duration-500">
                    <p className="text-white font-bold">Email already exists!</p>
                </div>
             )}
        </div>
    
        
    );
}

