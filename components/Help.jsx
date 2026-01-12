// pages/ideas/help.js

import { useState, useRef } from "react";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext"; // Adjust path as needed

import mark from "@/public/assets/images/mark.png"; // Corrected path

const HelpPage = () => {
    const { theme } = useTheme();
    const faqs = [
        {
            category: "🚀 Getting Started with CWXAI",
            description:
                "Learn how to begin your journey with CWXAI and generate research reports effortlessly.",
            items: [
                {
                    question: "How do I start my first research report?",
                    answer:
                        "Enter your idea, confirm the problem statement, and let CWXAI handle the heavy lifting.",
                },
                {
                    question: "What kind of reports can I generate?",
                    answer:
                        "CWXAI creates structured reports covering market research, feasibility analysis, competitor insights, and more.",
                },
                {
                    question: "How long does it take to generate a report?",
                    answer:
                        "Your AI-powered report is ready in just a few minutes, depending on the complexity of the research.",
                },
            ],
        },
        {
            category: "💡 Exploring Insights with AI",
            description:
                "Discover how CWXAI gathers research data and helps you dive deeper into your ideas.",
            items: [
                {
                    question: "How does CWXAI find research data?",
                    answer:
                        "Our AI scans the web, gathers relevant sources, and summarizes key insights—saving you hours of research.",
                },
                {
                    question: "Can I ask follow-up questions about my idea?",
                    answer:
                        "Yes! Use the AI Chat Assistant to dive deeper into any aspect of your idea, get clarifications, or explore new perspectives.",
                },
                {
                    question: "Does CWXAI provide citations for the research?",
                    answer:
                        "Absolutely! Our reports are backed by citations from credible sources.",
                },
            ],
        },
        {
            category: "🛠 Troubleshooting & Support",
            description:
                "Find solutions to common issues and get support for your CWXAI experience.",
            items: [
                {
                    question: "My report has missing information—what should I do?",
                    answer:
                        "Use the AI Chat Assistant to explore more angles, clarify insights, or get additional perspectives on your idea.",
                },
                {
                    question: "I’m experiencing slow report generation.",
                    answer:
                        "During high-demand times, processing may take slightly longer. Try again in a few minutes or check your internet connection.",
                },
                {
                    question: "How do I upgrade my plan?",
                    answer:
                        "Visit the Plans & Pricing page to choose the best option for your needs.",
                },
            ],
        },
    ];

    const [searchQuery, setSearchQuery] = useState("");
    const [openIndex, setOpenIndex] = useState(null);
    const [feedback, setFeedback] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const sectionRefs = useRef([]);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const scrollToSection = (index) => {
        sectionRefs.current[index]?.scrollIntoView({ behavior: "smooth" });
    };

    const handleSubmitFeedback = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token"); // Adjust according to your auth storage
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/chill/create-chill`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ chill_text: feedback }),
                }
            );
            if (response.ok) {
                setSubmitted(true);
            } else {
                console.error("Failed to create(feedback) chill text");
                // Optionally, add error handling or user notification here
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <div className="min-h-screen ">
            {/* Header */}
            <div
                className={`text-center py-12 px-4 ${theme === "light" ? "text-gray-800" : "text-gray-100"
                    }`}
            >
                <h1 className="text-2xl sm:text-5xl mb-4 md:mb-10 font-bold tracking-wide">
                    📖 Welcome to the <span className="text-purple-600">CWxAI</span> Help
                    Center
                </h1>
                <p
                    className={`text-md sm:text-lg mt-3 max-w-2xl mx-auto ${theme === "light" ? "text-gray-700" : "text-gray-300"
                        }`}
                >
                    <p className=" font-semibold mb-2">
                        Need assistance? We’re here to help!
                    </p>
                    Whether you’re starting a new report, exploring insights, or
                    troubleshooting, this guide will walk you through everything.
                </p>
            </div>

            {/* Category Cards */}
            <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row gap-6">
                {faqs.map((section, sectionIndex) => (
                    <div
                        key={sectionIndex}
                        className={`w-full sm:w-1/3 p-6 shadow-md rounded-xl text-center font-semibold transition-transform transform duration-300 hover:scale-105 hover:shadow-lg ${sectionIndex === 1
                            ? "bg-purple-900 "
                            : theme === "light"
                                ? "bg-white "
                                : "bg-[#0c1525]"
                            }`}
                    >
                        <h3
                            className={`text-xl font-bold ${sectionIndex === 1
                                ? "text-white"
                                : theme === "light"
                                    ? "text-gray-800"
                                    : "text-gray-100"
                                }`}
                        >
                            {section.category}
                        </h3>
                        <p
                            className={`text-sm mt-2 ${sectionIndex === 1
                                ? "text-gray-300"
                                : theme === "light"
                                    ? "text-gray-600"
                                    : "text-gray-500"
                                }`}
                        >
                            {section.description}
                        </p>
                        <button
                            className={`mt-4 font-bold py-2 px-4 rounded-lg transition-colors duration-300 hover:opacity-90 ${sectionIndex === 1
                                ? "bg-white text-gray-800"
                                : "bg-purple-900 text-gray-200"
                                }`}
                            onClick={() => scrollToSection(sectionIndex)}
                        >
                            See in detail
                        </button>
                    </div>
                ))}
            </div>

            {/* FAQ Sections */}
            <div className="max-w-5xl mx-auto pr-1">
                {faqs.map((section, sectionIndex) => (
                    <div
                        key={sectionIndex}
                        className="mb-10"
                        ref={(el) => (sectionRefs.current[sectionIndex] = el)}
                    >
                        <h2
                            className={`text-lg font-bold  mt-6 ${theme === "light" ? "text-gray-900" : "text-gray-100"
                                }`}
                        >
                            {section.category}
                        </h2>
                        <div className="mt-4 space-y-4">
                            {section.items.map((faq, index) => (
                                <div key={index}>
                                    <button
                                        className={`w-full text-left flex justify-between items-center font-medium text-base  py-3 ${theme === "light" ? "text-gray-800" : "text-gray-100"
                                            }`}
                                        onClick={() => toggleFAQ(`${sectionIndex}-${index}`)}
                                    >
                                        <p className="flex items-center">
                                            <Image
                                                className=" w-4 h-4  sm:mr-2"
                                                src={mark}
                                                alt=""
                                                width={16} // set width
                                                height={16} // set height
                                            />
                                            {faq.question}
                                        </p>
                                        <span className="text-purple-500 font-bold transition-transform duration-300">
                                            {openIndex === `${sectionIndex}-${index}` ? "-" : "+"}
                                        </span>
                                    </button>
                                    <div
                                        className={`transition-all duration-300 ${openIndex === `${sectionIndex}-${index}` ? "block" : "hidden"
                                            }`}
                                    >
                                        <p
                                            className={`${theme === "light" ? "text-gray-600" : "text-gray-500"
                                                } mt-2 `}
                                        >
                                            {faq.answer}
                                        </p>
                                    </div>
                                    <hr
                                        className={` my-3 ${theme === "light" ? "border-gray-300" : "border-gray-700"
                                            }`}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Feedback Section */}
            <div
                className={`mt-10 mb-10 p-6 shadow-lg rounded-xl max-w-5xl mx-auto px-4 ${theme === "light" ? "bg-white" : "bg-[#0c1525]"
                    }`}
            >
                <h3
                    className={`text-lg font-bold  ${theme === "light" ? "text-gray-900" : "text-gray-100"
                        }`}
                >
                    💬 We'd love your feedback!
                </h3>
                <p
                    className={`mt-2 text-sm ${theme === "light" ? "text-gray-700" : "text-gray-300"
                        }`}
                >
                    Help us improve by sharing your thoughts about your experience.
                </p>
                {!submitted ? (
                    <form className="mt-4" onSubmit={handleSubmitFeedback}>
                        <textarea
                            className={`w-full p-3 border-[0.5px] rounded-lg focus:outline-none focus:ring-[0.5px] focus:ring-purple-500 ${theme === "light"
                                ? "border-gray-300"
                                : "border-gray-700 bg-gray-800 text-white"
                                }`}
                            placeholder="Write your feedback here..."
                            rows="4"
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                        ></textarea>
                        <button
                            type="submit"
                            className="mt-4 text-sm bg-purple-900 text-white py-2 px-6 rounded-lg font-bold hover:opacity-90"
                        >
                            Submit Feedback
                        </button>
                    </form>
                ) : (
                    <p className="mt-4 text-green-600 font-semibold">
                        Thank you for your feedback!
                    </p>
                )}
            </div>
        </div>
    );
};

export default HelpPage;