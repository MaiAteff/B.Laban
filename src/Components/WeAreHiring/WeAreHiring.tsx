import React from "react";
import Logo from "../../assets/images/wah.jpg";
import { FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
const AboutBlaban: React.FC = () => {
    return (
        <section className="grid lg:grid-cols-2 px-10 lg:px-20 py-16 items-center relative min-h-screen">
            <div className="lg:pr-20 mb-10">
                <div className="font-bold text-4xl lg:text-4xl mb-6">B.Laban - بـ لبن</div>
                <div className="bg-[#0074d9] w-1/3 h-[5px] mb-5"></div>
                <div className="text-[#7F7F7F] text-2xl lg:text-lg font-sans font-bold">You are amazing and talented! We should arrange for an appointment with you</div>
                <div className="text-[#7F7F7F] font-sans text-xl font-semibold">Contact Us via E-Mail or LinkedIN</div>
                <div className="my-2 flex flex-col lg:flex-row">
                    <a className="btn text-white bg-[#0074d9] lg:w-1/2 rounded-full text-lg py-5" href="https://www.linkedin.com/company/b-laban-%D8%A8%D9%80-%D9%84%D8%A8%D9%86"><FaLinkedin/> LinkedIn</a>
                    <a className="btn text-white bg-[#0074d9] lg:w-1/2 rounded-full text-lg py-5" href="mailto:info@blaban.net"><MdEmail/> Email</a>
                </div>
            </div>
            <div>
                <img src={Logo} alt="About logo" />
            </div>
        </section>
    );
};

export default AboutBlaban;
