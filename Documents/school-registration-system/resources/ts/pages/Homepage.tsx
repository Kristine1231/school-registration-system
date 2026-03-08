import "../../css/app.css";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import HomePng from "../assets/home.png";

export default function Dashboard() {

    const navigate = useNavigate();
    const API_URL = "http://127.0.0.1:8000";

    const getCsrfToken =  async () => {
      await axios.get(`${API_URL}/sanctum/csrf-cookie`, { withCredentials: true });
    } 

    useEffect(() => {
      getCsrfToken();
    }, [])
    
    return (
        <div className="fixed inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#2c60d1] to-[#27a9fe]"></div>
        <img
          src={HomePng}
          alt="Background"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10">

          <div className="text-left ml-[5vh] pt-[5vh] text-[80px] text-white tracking-[30px] font-bold mt-[50px]">
            <h1>SCHOOL</h1>
            <h1>ADMISSION</h1>
          </div>

          <div className="ml-[5vh] mt-[15vh] text-white text-[30px] font-bold border-b w-fit">
            <button
                onClick={() => navigate("/register")}
                className="relative overflow-hidden px-6 py-3 font-bold text-white group">
                <span className="absolute bottom-0 left-0 w-full h-0 bg-gradient-to-t from-[#27a9fe] to-transparent transition-all duration-500 group-hover:h-[20px]"></span>
                <span className="relative z-10">
                  REGISTER NOW
                </span>
              </button>
          </div>

        </div>
      </div>
        
    );
}