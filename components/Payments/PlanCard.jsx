"use client";

import { useRouter } from "next/navigation"; // Use Next.js router
import { useAuth } from "@/context/AuthContext"; 
import { useTheme } from "@/context/ThemeContext";

const PlanCard = ({ plan, onOpenModal, confirmModalShow }) => {
    const { theme } = useTheme();
    const { user } = useAuth();
    const router = useRouter();
    const isLightTheme = theme === "light";

    const handleGetStarted = () => {
        if (!user) {
            router.push(`/signin?from=${encodeURIComponent(window.location.pathname)}`);
        } else {
            onOpenModal(plan);
        }
    };

    const getNonPopularPlanClasses = () => {
        let classes = 'bg-white border-[0.5px] border-purple-100 shadow-[0px_0px_17px_-2px_#ae63f2] z-10';
        if (isLightTheme) {
            classes += ' shadow-[0px_0px_100px_8px_#edd9ff]';
        }
        return classes;
    };

    return (
        <div
            className={`rounded-3xl mx-6 lg:mx-0 mb-4 sm:mb-8 md:mb-0 overflow-hidden relative 
                    ${plan.isPopular ? 'bg-[#7121bb] z-20 text-white' : getNonPopularPlanClasses()}
                    ${plan.isPopular && !confirmModalShow ? "md:scale-y-[115%] md:scale-x-[121%]" : ""}`}
        >
            <div className="px-4 sm:px-6 pb-4 pt-4 sm:pt-8">
                <h3 style={{ fontFamily: "'Acme', sans-serif" }} className="text-xl md:text-2xl font-semibold">
                    {plan.title}
                </h3>
                <p className={`mt-1 text-sm md:text-md ${plan.isPopular ? 'text-gray-300' : 'text-gray-500'}`}>
                    {plan.description}
                </p>

                <div className="mt-2 sm:mt-4">
                    <span className="text-xl md:text-4xl font-bold">${plan.price}
                        <span className={`text-lg md:text-2xl ml-2 ${plan.isPopular ? "text-gray-300" : "text-gray-700"}`}>
                            {`(credits : ${
                                plan.price === 3 ? 1 : 
                                plan.price === 12 ? 5 : 
                                plan.price === 25 ? 10 : 0
                            })`}
                        </span>
                    </span>
                </div>

                <div className="mt-3 sm:mt-6">
                    <h4 className={`text-sm font-semibold ${plan.isPopular ? 'text-gray-100' : 'text-gray-800'}`}>What's included</h4>
                    <ul className="mt-2 sm:mt-4 space-y-1">
                        {plan.features.map((feature, index) => (
                            <li key={index} className="flex items-center">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 64 64"
                                    style={{ fill: plan.isPopular ? 'white' : '#7121bb' }}
                                >
                                    <path d="M32,6C17.641,6,6,17.641,6,32c0,14.359,11.641,26,26,26s26-11.641,26-26C58,17.641,46.359,6,32,6z M29.081,42.748	l-10.409-9.253l2.657-2.99l7.591,6.747L44,21l3.414,3.414L29.081,42.748z" />
                                </svg>
                                <span className={`ml-2 text-sm md:text-md ${plan.isPopular ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {!confirmModalShow && (
                    <div className="flex justify-center">
                        <button
                            onClick={handleGetStarted}
                            className={`hover:scale-105 transition-all duration-400 mt-5 sm:mt-10 mb-3 block rounded-2xl py-3 md:py-4 px-15 md:px-22 hover:cursor-pointer font-semibold ${
                                plan.isPopular ? 'bg-white text-[#8A2BE2] hover:bg-[#E6E6FA]' : 'bg-[#8A2BE2] text-white hover:bg-[#7811c2]'
                            }`}
                        >
                            Get Started
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PlanCard;
