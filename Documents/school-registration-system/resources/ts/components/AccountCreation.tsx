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


export default function AccountCreation () {
    const [emailError, setEmailError] = useState(false);


    const [formData, setFormData] = useState<SignupFormStaff>({
            name: "",
            email: "",
            password: "",
            password_confirmation: ""


        });


    const handleSubmitStaff = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (formData.password !== formData.password_confirmation) {
            alert("Passwords do not match");
            return;
        }

        try {
            await axios.post(
                "/api/registerStaff",
                formData,
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token"),
                        Accept: "application/json",
                    },
                }
            );

            alert("Account Created.");

            setFormData({
                name: "",
                email: "",
                password: "",
                password_confirmation: "",
            });

        } catch (err: any) {
            
            if (err.response) {
                alert("Email already taken.");
            } else {
                alert("Something went wrong.");
            }
        }
    };


    return(
        <div className="mx-auto p-[25px] border border-gray rounded-[5px]">

            <form onSubmit={handleSubmitStaff} className="grid text-white mt-[0vh]">

                 <div className="flex flex-col">
                    <label htmlFor="name">Name:</label>
                    <input
                        type="string"
                        id="name"
                        name="name"
                        placeholder="Enter full name.."
                        required
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                        }
                        className="p-2 rounded border border-gray-300 text-black w-[100%]"
                    />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                        }
                        className="p-2 rounded border border-gray-300 text-black w-[100%]"
                    />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Password"
                        required
                        value={formData.password}
                        onChange={(e) =>
                            setFormData({ ...formData, password: e.target.value })
                        }
                        className="p-2 rounded border border-gray-300 text-black w-[100%]"
                    />
                </div>

                <div className="flex flex-col">
                    <label htmlFor="confirm_password">Confirm Password:</label>
                    <input
                        type="password"
                        id="confirm_password"
                        name="password_confirmation"
                        placeholder="Confirm Password"
                        required
                        value={formData.password_confirmation}
                        onChange={(e) =>
                            setFormData({ ...formData, password_confirmation: e.target.value })
                        }
                        className="p-2 rounded border border-gray-300 text-black w-[100%]"
                    />
                </div>

                <button
                    type="submit"
                    className="mt-[10px] bg-[#fcc990] text-[#2c60d1] font-bold py-2 px-4 rounded hover:bg-[#e6b87c] w-min ml-auto"
                >
                    Create
                </button>

            </form>
            </div>
    );
}