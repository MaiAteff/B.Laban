import React from "react";
import { useTranslation } from "react-i18next";
import heroImg from "../../assets/images/ice-1.jpg";
import { FaCircleChevronRight } from 'react-icons/fa6';
const Hero: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section className="flex flex-col items-center pt-16 lg:pt-0 lg:flex-row relative bg-[#F3F3F3]">
            
            <div className="text-center w-full lg:text-left px-8 lg:px-24">
                <h1 className="text-4xl lg:text-5xl font-bold text-[#0057A3] tracking-tighter leading-relaxed">
                    {t("hero_heading")}
                </h1>
                <p className="text-3xl text-[#797979] font-semibold font-sans">
                    {t("hero_subheading")}
                </p>
                <button className="w-full justify-center lg:w-max flex text-xl items-center mt-12 mb-6 gap-5 bg-[#0074d9] text-[#cce3f7] px-8 py-2 rounded-md hover:bg-blue-700 transition">
                    {t("see_our_products")}
                    <FaCircleChevronRight className="text-xl" />
                </button>
            </div>
            <div className="relative w-full lg:h-screen">
                {/* Hidden SVG for clipPath definition */}
                <svg width="0" height="0" className="absolute">
                    <defs>
                        <clipPath id="waveClip" clipPathUnits="objectBoundingBox">
                            <path d="M0,0.45 C0,0.45 0,0 0.45,0 L1,0 L1,0.55 C1,0.55 1,1 0.55,1 L0,1 L0,0.45 Z" />
                        </clipPath>
                    </defs>
                </svg>

                {/* Image with clip-path reference */}
                <img
                    src={heroImg}
                    alt="Hero"
                    className="w-full h-full object-cover"
                    style={{
                        clipPath: 'url(#waveClip)'
                    }}
                />
            </div>
            {/* Bottom wave background */}
            <svg
                className="absolute -bottom-px left-0 w-full"
                viewBox="0 0 1440 220"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    fill="#ffffff"
                    d="M0,160 L1440,220 L0,220Z"
                />
            </svg>
            {/* top wave background */}
            <svg
                className="absolute top-0 left-0 w-full"
                viewBox="0 0 1440 220"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    fill="#ffffff"
                    d="M0,30 C0,30 290,0 720,20 C720,20 1070,50 1440,20 L1440,0 L0,0 Z"
                />
            </svg>
        </section>
    );
};

export default Hero;
