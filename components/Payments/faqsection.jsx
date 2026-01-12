"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useTheme } from "@/context/ThemeContext";

// Reference the image from the public folder:
const mark = "/assets/images/mark.png"; // Ensure the image is placed in public/assets/images

const FaqSection = ({ faqData }) => {
  const { theme } = useTheme();
  const [openQuestions, setOpenQuestions] = useState([]);
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [controls, inView]);

  const toggleQuestion = (index) => {
    setOpenQuestions((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const faqVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const faqItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  };

  return (
    <div className={`${theme === "light" ? "bg-white" : "md:bg-[#0d1420] md:border md:border-purple-400"} py-16 rounded-3xl`}>
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side: Title and Description */}
        <div className="text-center">
          <h2 className={`${theme === "light" ? "text-gray-800" : "text-gray-100"} text-2xl sm:text-4xl font-bold mb-4`}>
            Frequently Asked Questions
          </h2>
          <p className={`${theme === "light" ? "text-gray-500" : "text-gray-300"} md:text-xl mb-6`}>
            We Got Your Answers.
          </p>
          <div className="flex justify-center items-center">
            <div className="relative inline-flex items-center justify-center p-1">
              <Link
                href="/signin"
                role="button"
                className="relative inline-flex border-[2.3px] border-gray-700 bg-gray-900 rounded-lg items-center justify-center text-base px-8 py-3 font-semibold text-white transition-all hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side: FAQ Items */}
        <motion.div
          ref={ref}
          className=""
          variants={faqVariants}
          initial="hidden"
          animate={controls}
        >
          {faqData.map((item, index) => (
            <motion.div
              key={index}
              className="mb-4 border-b border-gray-200 last:border-none"
              variants={faqItemVariants}
            >
              <div className="flex items-center justify-between py-3 cursor-pointer" onClick={() => toggleQuestion(index)}>
                <div className="flex items-center">
                  <span className="mr-2 hidden sm:block">
                    <img className="w-5 h-5" src={mark} alt="" />
                  </span>
                  <h3 className={`${theme === "light" ? "text-gray-900 hover:text-indigo-700" : "text-gray-200"} sm:text-lg text-black`}>
                    {item.question}
                  </h3>
                </div>
                <button className="focus:outline-none">
                  {openQuestions.includes(index) ? (
                    <span className="text-gray-600 font-bold">-</span>
                  ) : (
                    <span className="text-gray-600 font-bold">+</span>
                  )}
                </button>
              </div>
              <div
                className={`${
                  theme === "light" ? "text-gray-600" : "text-gray-400"
                } overflow-hidden transition-height duration-300 ease-in-out ${openQuestions.includes(index) ? "max-h-40 p-4" : "max-h-0 p-0"}`}
              >
                <div className="text-sm md:text-base">
                  {item.answer.split("\n").map((paragraph, i) => (
                    <p key={i} className="mb-2">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default FaqSection;
