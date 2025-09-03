import React, { useState } from 'react';
import welcomeBgImage from '../Images/00.png';
import customIcon from '../Images/image 24.png';
import { useNavigate } from 'react-router-dom';

const GHLForm = () => {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const textColor = "text-[#233C54]";
    const buttonBgColor = "bg-[#233C54]";
    const buttonHoverBgColor = "hover:bg-[#1a2c3f]";

    return (
        <div
            className="min-h-screen w-screen flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat relative"
            style={{ backgroundImage: `url(${welcomeBgImage})` }}
        >
            <div className="absolute top-0 left-0 p-6 md:p-8 z-10">
                <img
                    src={customIcon}
                    alt="Clarity OS Logo"
                    className="h-10 w-auto md:h-27"
                />
            </div>
            <form className="bg-white/80 p-8 rounded-xl shadow-md w-full max-w-md flex flex-col gap-5 z-10 mt-20">
                <h1 className={`text-2xl font-bold mb-2 text-center ${textColor} font-serif`}>GHL Form</h1>

                <p className='text-center text-gray-500 text-sm' >Disclaimer: We just added this to keep the flow intact, will add GHL form here once you share!</p>
                <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#233C54] bg-white/90 text-gray-800"
                />
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#233C54] bg-white/90 text-gray-800"
                />
                <input
                    type="text"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Message"
                    className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#233C54] bg-white/90 text-gray-800"
                />
                <button
                    onClick={() => navigate('/start-session')}
                    type="button"
                    className={`mt-4 text-white font-semibold py-2 rounded-lg transition-all ${buttonBgColor} ${buttonHoverBgColor} shadow-md text-base md:text-lg`}
                >
                    Next
                </button>
            </form>
        </div>
    );
};

export default GHLForm;