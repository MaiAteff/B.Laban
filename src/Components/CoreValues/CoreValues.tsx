import React from "react";
import { useTranslation } from "react-i18next";
const CoreValues: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section className="relative bg-[#0074D9] h-screen w-full flex items-center">
            <div className="text-white px-4 lg:px-48">
                <div className="text-center font-bold text-5xl font-sans">{t("core_values")}</div>
                <div className="text-2xl lg:text-3xl pt-10 flex justify-center flex-col">
                    <div>1. People:Employees, customers, and partners drive our success.</div>
                    <div>2. Innovation: Redefining desserts with creativity and tradition.</div>
                    <div>3. Quality: Ensuring excellence in every product.</div>
                </div>
                <div className="text-xl pt-16 text-center drop-shadow-2xl font-sans">Blaban aims to become a globally recognized leader in the dessert industry with branches worldwide.</div>
                <div className="flex flex-col lg:flex-row justify-between items-center pt-16 text-lg font-sans text-center pb-4">
                    <div className="px-16 text-sm lg:text-base pt-4"><span className="text-3xl lg:text-5xl font-semibold">140+</span> And More Every Week <span className="font-bold text-2xl lg:text-3xl block">Branch</span></div>
                    <div className="px-16 pt-4"><span className="text-3xl lg:text-5xl font-semibold">160+</span> <span className="font-bold text-2xl lg:text-3xl block">Products</span></div>
                    <div className="px-16 pt-4"><span className="text-3xl lg:text-5xl font-semibold">3M+</span> <span className="font-bold text-2xl lg:text-3xl block">{t("customers")}</span></div>
                </div>
            </div>
        </section>
    );
};

export default CoreValues;
