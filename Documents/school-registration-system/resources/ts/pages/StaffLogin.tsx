import "../../css/app.css";
import React from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { useState } from "react";


axios.defaults.withCredentials = true;
axios.defaults.baseURL = "http://127.0.0.1:8000";
axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";

const API_URL = "http://127.0.0.1:8000";

export default function StaffLogin() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = Object.fromEntries(new FormData(e.currentTarget).entries());

        const data = {
            email,
            password,
            };

        try {
            await axios.post(`${API_URL}/login`, {
            email,
            password,
            }, { withCredentials: true }).then((res) => {
                console.log(res);

                localStorage.setItem('token', res.data.token)

            })
            


            // 3️⃣ Redirect to dashboard
            navigate("/admin-dashboard");
        } catch (err) {
            console.error("Login failed", err);
            alert("Invalid credentials");
        }
    };

    return (
        <div className="fixed inset-0 p-[5vh] bg-gradient-to-b from-[#2c60d1] to-[#27a9fe]" >
            <div className="text-center mt-[7vh]">
                <h3 className="text-[35px] font-bold mb-6 text-[#fcc990]">Staff Login</h3>
            </div>
           <div className="w-1/4 mx-auto p-[25px] border border-gray rounded-[5px]">
                
                <form onSubmit={handleSubmit} className="grid space-y-2 columns-2 text-white mt-[0vh]" >

                    <div className="flex flex-col">
                        <label htmlFor="email">Email:</label>
                        <input type="email" id="email" name="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)} className="p-2 rounded border border-gray-300 text-black w-[100%]" />
                    </div>
                        
                    <div className="flex flex-col">
                        <label htmlFor="password">Password:</label>
                        <input type="password"  placeholder="Password" id="password" name="password" value={password} onChange={e => setPassword(e.target.value)} required className="p-2 rounded border border-gray-300 text-black w-[100%]" />
                    </div>
    
                    <button type="submit" className="bg-[#fcc990] text-[#2c60d1] font-bold py-2 px-4 rounded hover:bg-[#e6b87c] w-min ml-auto">
                        Login
                    </button>
                </form>
           </div>
        </div>
        
    );
}