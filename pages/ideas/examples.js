"use client"; // Required for animations and context


import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";
import Sidebar from "@/components/Sidebar";

const demoVentures = [
    {
        slug: "AI-Powered-Services-Healthtech",
        title: "Demo 1 - AI-Powered Services Healthtech",
        isDemo: true,
        problem:
            "This idea addresses critical gaps in the healthcare industry by providing real-time patient data analysis, enabling personalized treatment plans and improving overall patient care efficiency.",

    },
    {
        slug: "Sustainable-Product-Lines",
        title: "Demo 2 - Sustainable Product Lines",
        isDemo: true,
        problem:
            "The brand addresses the pressing environmental impact of fast fashion by promoting sustainable alternatives, focusing on biodegradable materials and eco-friendly production methods.",

    },
    {
        slug: "AI-in-Retail",
        title: "Demo 3 - AI in Retail",
        isDemo: true,
        problem:
            "In this business idea addresses critical challenges faced by retailers in delivering personalized shopping experiences and managing inventory effectively.",

    },
    {
        slug: "AI-Powered-Services-Healthtech-Test",
        title: "Demo 3 - AI in Test",
        isDemo: true,
        problem:
            "In this business idea addresses critical challenges faced by retailers in delivering personalized shopping experiences and managing inventory effectively.",

    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
};

const getProblemPreview = (problem) => {
    if (!problem) return "";
    const words = problem.split(" ");
    return words.length <= 10 ? problem : words.slice(0, 10).join(" ") + "...";
};

export default function ExampleVentures() {
    const { theme } = useTheme();
    const router = useRouter();

    const handleVentureSelect = (venture) => {
        const slug = venture.slug;
        router.push(`/ideas/${slug}/Executive-Overview`);
    };

    return (
        <>
        <div className="flex min-h-screen">
            <Sidebar/>

        <div className="p-4 flex-1 m-4 md:ml-70 mt-20 md:mt-2">
            <h2 className={`${theme === "light" ? "text-gray-800" : "text-gray-100"} text-2xl font-bold mb-4`}>
                Example Ideas
            </h2>
            <motion.ul className="space-y-4" variants={containerVariants} initial="hidden" animate="visible">
                <AnimatePresence>
                    {demoVentures.map((venture) => (
                        <motion.li
                            key={venture.slug}
                            variants={itemVariants}
                            exit={{ opacity: 0, x: 20, transition: { duration: 0.3 } }}
                        >
                            <div
                                className={`border ${theme === "light"
                                        ? "bg-white border-gray-300 hover:border-purple-500"
                                        : "bg-[#0c1525] border-gray-500 hover:border-purple-600"
                                    } flex justify-between items-center rounded-xl shadow-lg hover:shadow-xl transition-border duration-300`}
                            >
                                <button
                                    className="w-full text-left p-6 font-semibold text-lg"
                                    onClick={() => handleVentureSelect(venture)}
                                >
                                    <div>
                                        <span className={`${theme === "light" ? "text-purple-600" : "text-gray-300"}`}>
                                            {venture.title}
                                        </span>
                                        {venture.problem && (
                                            <span className={`text-base ${theme === "light" ? "text-gray-700" : "text-gray-500"}`}>
                                                {" "}
                                                - {getProblemPreview(venture.problem)}
                                            </span>
                                        )}
                                    </div>
                                </button>
                            </div>
                        </motion.li>
                    ))}
                </AnimatePresence>
            </motion.ul>
        </div>
        </div>
        </>
    );
}
