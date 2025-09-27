import React from "react";
import { useTranslation } from "react-i18next";
import { HiHome } from 'react-icons/hi';
import { FaChevronRight } from 'react-icons/fa6';
import { NavLink } from "react-router-dom";
const AboutTitle: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section className="flex flex-col lg:items-center py-16 lg:flex-row relative bg-[#0074d9]">
            <div className="px-10 lg:px-20 text-white">
                <div className="flex items-center pb-4 gap-1 font-sans">
                    <HiHome className="text-2xl"/>
                    <NavLink to="/" className="text-xl">{t("home")}</NavLink>
                    <FaChevronRight className="text-sm"/>
                    <div className="text-xl text-[#A8CEF0]">{t("about")}</div>
                </div>
                <div className="font-bold text-4xl">About Us</div>
            </div>

            {/* Bottom wave background */}
            <svg
                className="absolute -bottom-px left-0 w-full"
                viewBox="0 0 1440 220"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    fill="#ffffff"
                    d="M0,220 L1440,160 L1440,220Z"
                />
            </svg>
        </section>
    );
};

export default AboutTitle;
