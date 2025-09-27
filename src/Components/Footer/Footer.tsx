import Logo from "../../assets/images/blabanlogo.png";
import {
    FaFacebookSquare,
    FaYoutube,
    FaInstagram,
    FaTiktok,
    FaLinkedin
} from "react-icons/fa";
import { FaSquarePhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaChevronRight } from 'react-icons/fa6';

const Footer: React.FC = () => {
    return (
        <div className="relative bg-[#F3F3F3] h-screen">
            <div className="relative flex flex-col lg:flex-row justify-center lg:justify-around items-center text-center h-2/5 px-10 lg:px-20">
                <div>
                    <div className="font-bold text-2xl lg:text-3xl text-center mb-2">Subscribe to our newsletter</div>
                    <div className="text-[#7D7D7D] text-lg leading-7 font-sans font-semibold">Sign up and stay up to date on all the latest news and sales!</div>
                </div>
                <div className="join">
                    <div>
                        <label className="input input-xl border-[#0074D9] rounded-lg border-4 pr-1 mt-4 lg:mt-0">
                            <input type="email" className="font-sans" placeholder="you@email.com" required />
                            <button className="btn bg-[#0074D9] border-[#0074D9] rounded-md"><FaChevronRight className="text-white text-md" /></button>
                        </label>
                        <div className="validator-hint hidden">Enter valid email address</div>
                    </div>
                </div>
            </div>
            <div className="relative bg-[#4097E3] pt-10 flex flex-col h-3/5">
                <svg
                    className="absolute -top-px left-0 w-full h-full"
                    viewBox="0 0 1440 420"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                >
                    <path
                        fill="#F3F3F3"
                        d="M0,30 C0,30 290,0 720,20 C720,20 1070,50 1440,20 L1440,0 L0,0 Z"
                    />
                </svg>

                <div className="lg:w-4/5 px-10 lg:px-20 flex justify-between items-start pb-4 font-sans lg:flex-row flex-col relative z-10 h-full">
                    <div>
                        <img src={Logo} alt="" className="w-[120px]" />
                        <div className="text-white my-2 text-2xl">B.Laban - بـ لبن </div>
                        <div className="text-[#003A6D] text-lg font-medium">
                            9 Abbas Helmy Street, Al Merghani Cairo, Egypt
                        </div>
                    </div>
                    <div className="w-full flex flex-row justify-between lg:justify-around flex-grow">
                        <div>
                            <div className="text-white font-bold text-xl mb-2">Main menu</div>
                            <div className="text-[#9ECAF1] space-y-1">
                                <div className="text-xl font-semibold"><a>Home</a></div>
                                <div className="text-xl font-semibold"><a>About</a></div>
                                <div className="text-xl font-semibold"><a>Our Menu</a></div>
                                <div className="text-xl font-semibold"><a>Contact</a></div>
                            </div>
                        </div>

                        <div>
                            <div className="text-white font-bold text-xl mb-2">Legal</div>
                            <div className="text-[#9ECAF1] space-y-1">
                                <div className="text-xl font-semibold"><a>Terms of use</a></div>
                                <div className="text-xl font-semibold"><a>Privacy Policy</a></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-auto px-10 lg:px-20 w-full bg-[#3988CC] font-sans text-white py-4 text-sm flex justify-between flex-col lg:flex-row">
                    <div className="text-xl text-center lg:text-left">
                        <div>Copyright ©2025 B.Laban , All rights reserved.</div>
                        <div>Made with ♥️ By <span className="underline">The X Net System's</span></div>
                    </div>
                    <div className="text-[#AAD1F2]">
                        <div className="flex justify-center lg:justify-end items-center text-xl">
                            <a className="hover:text-white px-1" href="#">
                                <FaFacebookSquare />
                            </a>
                            <a className="hover:text-white px-1" href="#">
                                <FaYoutube />
                            </a>
                            <a className="hover:text-white px-1" href="#">
                                <FaInstagram />
                            </a>
                            <a className="hover:text-white px-1" href="#">
                                <FaTiktok />
                            </a>
                            <a className="hover:text-white px-1" href="#">
                                <FaLinkedin />
                            </a>
                            <a className="hover:text-white px-1" href="tel:15761">
                                <FaSquarePhone />
                            </a>
                            <a className="text-2xl hover:text-white px-1" href="mailto:info@blaban.net">
                                <MdEmail />
                            </a>
                        </div>
                        <div className="lg:text-end text-center">Hit counter 510025</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
