import React from "react";
import img1 from "../../assets/images/oma.jpg";
import img2 from "../../assets/images/rbo.jpg";
import img3 from "../../assets/images/cash.jpg";
import img4 from "../../assets/images/kas.jpg";
import img5 from "../../assets/images/bom.jpg";
const ProductShowcaseWave: React.FC = () => {

    return (
        <section className="relative bg-[#F3F3F3] h-screen w-full">
            {/* Top wave */}
            <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1440 1320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path fill="#E1ECF5" d="M0,26 C240,160 480,32 720,96 C960,160 1200,32 1440,96 L1440,0 L1440,1320 L0,1320  Z" />
            </svg>
            <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1440 1320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path fill="#CEE3F6" d="M0,36 C240,170 480,42 720,106 C960,170 1200,42 1440,106 L1440,10 L1440,1320 L0,1320 Z" />
            </svg>
            <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1440 1320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                <path fill="#BFDCF6" d="M0,56 C240,190 480,72 720,126 C960,190 1200,52 1440,126 L1440,30 L1440,1320 L0,1320 Z" />
            </svg>

            <div className="relative z-10 overflow-hidden w-full py-20 flex justify-between items-center h-full">
                <div className="transform -translate-y-20 bg-white rounded-xl shadow-lg overflow-hidden transform hidden lg:block rotate-[4deg] scale-125 w-1/3 lg:1/5">
                    <img src={img1} alt="dish" className="w-full h-full object-cover" />
                </div>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden transform rotate-[-3deg] scale-125  w-1/3 lg:1/5">
                    <img src={img2} alt="dish" className="w-full h-full object-cover" />
                </div>
                <div className="transform -translate-y-11 bg-white rounded-xl shadow-lg overflow-hidden transform rotate-[4deg] scale-125 w-1/3 lg:1/5">
                    <img src={img3} alt="dish" className="w-full h-full object-cover" />
                </div>
                <div className="transform translate-y-8 bg-white rounded-xl shadow-lg overflow-hidden transform rotate-[-5deg] scale-125 w-1/3 lg:1/5">
                    <img src={img4} alt="dish" className="w-full h-full object-cover" />
                </div>
                <div className="transform -translate-y-7 bg-white rounded-xl shadow-lg overflow-hidden transform hidden lg:block rotate-[4deg] scale-125 w-1/3 lg:1/5">
                    <img src={img5} alt="dish" className="w-full h-full object-cover" />
                </div>
            </div>
            {/* Bottom wave */}
            <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 300" xmlns="http://www.w3.org/2000/svg">
                <path fill="#3993F1" d="M0,50 L1440,200 L1440,300 L0,300 Z" />
            </svg>
            <svg className="absolute -bottom-px left-0 w-full" viewBox="0 0 1440 300" xmlns="http://www.w3.org/2000/svg">
                <path fill="#0074D9" d="M0,200 L1440,50 L1440,300 L0,300 Z" />
            </svg>
        </section>
    );
};

export default ProductShowcaseWave;
