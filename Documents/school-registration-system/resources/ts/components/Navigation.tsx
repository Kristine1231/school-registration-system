import React, { ReactNode } from "react";

type Props = { children: ReactNode };

export default function Navigation({ children }: Props) {
    return (
        <div>
            {/* Fixed nav bar only */}
            <div className="fixed top-0 left-0 w-full p-6 z-50">
                <nav className="text-white font-sans text-[20px]">
                    <ul className="flex gap-[70px] list-none justify-center">
                        <li className="hover:text-[#fcc990]"><a href="/"> Home</a></li>
                        <li className="hover:text-[#fcc990]">About us</li>
                        <li className="hover:text-[#fcc990]">Courses</li>
                        <li className="hover:text-[#fcc990]">Contact</li>
                    </ul>
                </nav>
            </div>

            {/* Page content */}
            <div className="pt-[80px]">
                {children}
            </div>
        </div>
    );
}