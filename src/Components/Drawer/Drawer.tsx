import React, { useState } from "react";
import {
  FaFacebookSquare,
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaLinkedin,
  FaGlobe,
  FaCaretDown,
  FaSearch,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { FaSquarePhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { useTranslation } from "react-i18next";
import Logo from "../../assets/images/blabanlogo.png";

const Navbar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [lang, setLang] = useState<string>("en");

  const toggleLang = (lang: string) => {
    i18n.changeLanguage(lang);
    // document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    setLang(lang);
  };

  return (
    <div className="drawer shadow-lg relative z-50">
      <input id="main-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <div className="navbar shadow-sm bg-[#0074d9] px-16 py-[20px] grid grid-cols-3 items-center">
          {/* Left: logo + drawer toggle */}
          <div className="flex items-center">
            {/* Drawer toggle (mobile only) */}
            <div className="lg:hidden mr-2">
              <label
                htmlFor="main-drawer"
                aria-label="open sidebar"
                className="btn btn-ghost text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </label>
            </div>

            {/* Logo */}
            <a href="/" className="flex items-center gap-2">
              <img src={Logo} alt="Logo" className="h-10 w-auto" />
              <span className="text-2xl font-bold text-white whitespace-nowrap">
                B.Laban - بـ لبن
              </span>
            </a>
          </div>

          {/* Center: desktop menu */}
          <ul className="hidden lg:flex justify-center flex-nowrap menu menu-horizontal px-1 uppercase text-white whitespace-nowrap">
            <li><NavLink to="/" className={({ isActive }) => isActive ? "text-[#A8CEF0]" : ""}>{t("home")}</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => isActive ? "text-[#A8CEF0]" : ""}>{t("about")}</NavLink></li>
            <li><NavLink to="/menu" className={({ isActive }) => isActive ? "text-[#A8CEF0]" : ""}>{t("menu")}</NavLink></li>
            <li><NavLink to="/contact" className={({ isActive }) => isActive ? "text-[#A8CEF0]" : ""}>{t("contact")}</NavLink></li>
          </ul>

          {/* Right: social + lang + search (desktop only) */}
          <div className="hidden lg:flex justify-around items-center">
            <div className="lg:flex justify-end items-center">
              <a className="btn btn-ghost px-1 text-[#AAD1F2] text-lg" href="https://www.facebook.com/profile.php?id=61554331319184#">
                <FaFacebookSquare />
              </a>
              <a className="px-1 text-[#AAD1F2] text-lg" href="https://www.youtube.com/channel/UC6SoOT614g7gWSrtYn3eTmw">
                <FaYoutube />
              </a>
              <a className="px-1 text-[#AAD1F2] text-lg" href="https://www.instagram.com/b.laban.eg">
                <FaInstagram />
              </a>
              <a className="px-1 text-[#AAD1F2] text-lg" href="https://www.tiktok.com/@b.laban.egypt">
                <FaTiktok />
              </a>
              <a className="px-1 text-[#AAD1F2] text-lg" href="https://www.linkedin.com/company/b-laban-%D8%A8%D9%80-%D9%84%D8%A8%D9%86">
                <FaLinkedin />
              </a>
              <a className="px-1 text-[#AAD1F2] text-lg" href="tel:15761">
                <FaSquarePhone />
              </a>
              <a className="px-1 text-[#AAD1F2] text-xl" href="mailto:info@blaban.net">
                <MdEmail />
              </a>
            </div>
            {/* Lang switcher */}
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn rounded-field uppercase">
                <FaGlobe />
                {lang}
                <FaCaretDown />
              </div>
              <ul tabIndex={0} className="menu dropdown-content bg-white rounded-box z-1 mt-3 w-52 p-2 shadow-sm">
                <li onClick={() => toggleLang("en")}><a>English</a></li>
                <li onClick={() => toggleLang("ar")}><a>Arabic</a></li>
              </ul>
            </div>
            <a className="px-1 text-[#AAD1F2] text-xl"><FaSearch /></a>
          </div>
        </div>
      </div>

      {/* Drawer sidebar (mobile) */}
      <div className="drawer-side">
        <label htmlFor="main-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
        <ul className="menu bg-base-200 min-h-full w-80 p-4">
          <li><NavLink to="/">{t("home")}</NavLink></li>
          <li><NavLink to="/about">{t("about")}</NavLink></li>
          <li><NavLink to="/products">{t("menu")}</NavLink></li>
          <li><NavLink to="/contact">{t("contact")}</NavLink></li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
