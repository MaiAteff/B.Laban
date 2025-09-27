import React from "react";
import Logo from "../../assets/images/bl.jpg";
const AboutBlaban: React.FC = () => {
    return (
        <section className="grid lg:grid-cols-2 px-10 lg:px-20 py-16 items-center text-center lg:text-left relative min-h-screen">
            <div className="lg:pr-28 mb-10">
                <div className="font-bold text-4xl lg:text-6xl mb-6">About Blaban</div>
                <div className="text-[#7F7F7F] text-2xl lg:text-3xl font-sans">Established in 2021 , Alexandria, Blaban began as a small factory specializing in traditional Egyptian desserts such as rice pudding, couscous, Om Ali, and ice cream. Blaban revolutionized the market with its innovative product, Ashtouta, which quickly became a bestseller and drove rapid growth.</div>
            </div>
            <div>
                <img src={Logo} className="rounded-lg" alt="About logo" />
            </div>
        </section>
    );
};

export default AboutBlaban;
