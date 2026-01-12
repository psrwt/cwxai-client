import { motion } from "framer-motion";
import Link from "next/link";
import Bubble from "../animation/Bubble";
import { useTheme } from "@/context/ThemeContext";

const HeroSection = () => {
    const { theme } = useTheme();
    const isLightTheme = theme === "light";

    const buttonStyle = {
        background: isLightTheme ? "bg-gray-900" : "bg-gray-950",
        hoverBackground: isLightTheme ? "hover:bg-gray-800" : "hover:bg-gray-900",
        motionBackground: isLightTheme
            ? "bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-400"
            : "border border-gray-600",
        textColor: "text-white",
    };

    return (
        <div className="relative w-full flex justify-center text-center font-sans pt-20 sm:pt-28 px-4 sm:px-6 md:px-8">
            <Bubble length={20} />

            <div className="relative z-10 max-w-5xl mx-auto">
                {/* Hero Title */}
                <motion.div
                    className="text-center flex justify-center"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                // style={{ fontFamily: "'Roboto-slab'," }}
                >
                    <span className="absolute mx-auto py-4 flex border w-fit bg-gradient-to-r blur-xl from-[#8A2BE2] via-purple-500 to-pink-500 bg-clip-text text-4xl sm:text-6xl md:text-7xl font-extrabold text-transparent text-center select-none">
                        Validate Your Ideas
                    </span>
                    <h1 className="relative top-0 w-fit h-auto py-4 flex justify-center items-center bg-gradient-to-r from-[#8A2BE2] via-purple-500 to-pink-500 bg-clip-text text-4xl sm:text-6xl md:text-7xl font-extrabold text-transparent text-center">
                        Validate Your Ideas
                    </h1>
                </motion.div>

                {/* Subheading */}
                <motion.h2
                    className="text-xl sm:text-xl md:text-5xl font-bold mb-4 leading-tight"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                >
                    <span className={`${theme === "light" ? "text-gray-900" : "text-gray-100"}`}>
                        Before You <span className="">Waste Months</span> Building
                    </span>
                    <br />
                    <span className={`${theme === "light" ? "text-gray-900" : "text-gray-100"}`}>
                        The Wrong Thing !!
                    </span>
                </motion.h2>


                {/* Supporting Statement */}
                <motion.div
                    className={`${theme === "light" ? "text-gray-600" : "text-gray-300"} max-w-2xl mx-auto px-4 md:text-lg font-medium mt-4`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <p className="mt-2">
                        Delivers deep, tailored startup validation—<span className="italic"> no fluff, just insight.</span>
                    </p>
                    {/* <p className="mt-2 text-sm md:text-base text-gray-500">
                        AI-driven idea insights transforming vision into action with real-time data.
                    </p> */}
                </motion.div>

                {/* Buttons */}
                <motion.div
                    className="mt-10 flex justify-center items-center gap-4 flex-wrap"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.7 }}
                >
                    {/* Get Started - Purple Gradient with Arrow Animation */}
                    <div className="relative inline-flex items-center justify-center group">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`relative inline-flex items-center justify-center px-5 md:px-8 py-3 text-base md:text-lg font-semibold text-white rounded-xl bg-gradient-to-r from-purple-600 to-violet-700 shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group`}
                        >
                            <Link href="/signin" className="w-full h-full flex items-center">
                                Get Started
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 10 10"
                                    height="10"
                                    width="10"
                                    fill="none"
                                    className="ml-2 mt-0.5 stroke-white stroke-2"
                                >
                                    <path
                                        d="M0 5h7"
                                        className="transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                                    />
                                    <path
                                        d="M1 1l4 4-4 4"
                                        className="transition-transform duration-300 group-hover:translate-x-[3px]"
                                    />
                                </svg>
                            </Link>
                        </motion.div>
                    </div>


                    {/* Live Demo - Theme-Aware Button */}
                    <Link href="/live-demo" passHref legacyBehavior>
                        <motion.a
                            className={`inline-flex items-center px-5 md:px-8 py-3 text-base  font-semibold rounded-xl border transition-all duration-300
        ${theme === "light"
                                    ? "border-gray-300 text-gray-700"
                                    : "border-gray-800 text-gray-300"}`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Live Demo
                        </motion.a>
                    </Link>
                </motion.div>





                {/* Founders Join Section */}
                <motion.div
                    className="mt-10 flex flex-col sm:flex-row items-center justify-center text-center px-4 space-y-4 sm:space-y-0 sm:space-x-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.9 }}
                >
                    {/* Avatar Group */}
                    <div className="flex items-center justify-center -space-x-3">
                        <img
                            className={`w-11 h-11 rounded-full border-2 ${theme === "light" ? "border-white" : "border-gray-800"
                                }`}
                            src="https://randomuser.me/api/portraits/women/44.jpg"
                            alt="Founder 1"
                        /><img
                            className={`w-11 h-11 rounded-full border-2 ${theme === "light" ? "border-white" : "border-gray-100"
                                }`}
                            src="https://randomuser.me/api/portraits/men/46.jpg"
                            alt="Founder 2"
                        /><img
                            className={`w-11 h-11 rounded-full border-2 ${theme === "light" ? "border-white" : "border-gray-800"
                                }`}
                            src="https://randomuser.me/api/portraits/women/45.jpg"
                            alt="Founder 3"
                        />

                        <div
                            className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-medium border-2 ${theme === "light"
                                ? "bg-gray-100 border-white"
                                : "bg-gray-200 border-gray-800"
                                }`}
                        >
                            +99
                        </div>

                    </div>

                    {/* Supporting Text */}
                    <p className={`text-sm sm:text-base font-medium max-w-xs sm:max-w-md ${theme === "light" ? "text-gray-700" : "text-gray-400"}`}>
                        Join thousands of founders getting clarity.
                    </p>
                </motion.div>

            </div>
        </div>
    );
};

export default HeroSection;
