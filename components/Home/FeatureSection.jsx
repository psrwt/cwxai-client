"use client"; // Required for Next.js client components

import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useTheme } from "@/context/ThemeContext";
import Image from "next/image";
import data from "@/Data/data";

// Reference images from the public folder:
const ReportLogo = "/assets/images/homefeature_logo/ReportLogo.png";
const IdeaExpansionLogo = "/assets/images/homefeature_logo/IdeaExpansionLogo.png";
const WebIntelligenceLogo = "/assets/images/homefeature_logo/WebIntelligenceLogo.png";
const MarketLogo = "/assets/images/homefeature_logo/MarketLogo.png";
const AssistantLogo = "/assets/images/homefeature_logo/AssistantLogo.svg";
const PlansLogo = "/assets/images/homefeature_logo/PlansLogo.png";

const imageMap = {
  ReportLogo,
  IdeaExpansionLogo,
  WebIntelligenceLogo,
  MarketLogo,
  AssistantLogo,
  PlansLogo,
};

const FeatureSection = () => {
  const { theme } = useTheme();
  const controls = useAnimation();
  const [ref, inView] = useInView({ threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <motion.div
      className="container mx-auto px-4 mt-20"
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: 0.3,
            staggerChildren: 0.2,
          },
        },
      }}
    >
      <motion.div
        className="max-w-screen-md mb-8 lg:mb-12"
        variants={{
          hidden: { y: -30, opacity: 0 },
          visible: {
            y: 0,
            opacity: 1,
            transition: {
              duration: 0.7,
              type: "spring",
              stiffness: 120,
            },
          },
        }}
      >
        <h2
          className={`mb-4 text-2xl sm:text-4xl font-bold ${
            theme === "light" ? "text-gray-800" : "text-gray-100"
          }`}
        >
          From{" "}
          <span
            style={{ fontFamily: "'Acme', sans-serif" }}
            className="text-purple-700"
          >
            Idea
          </span>{" "}
          to{" "}
          <span
            style={{ fontFamily: "'Acme', sans-serif" }}
            className="text-purple-700"
          >
            Execution
          </span>{" "}
          in Minutes
        </h2>
        <motion.p
          className={`${
            theme === "light" ? "text-gray-600" : "text-gray-400"
          } text-sm sm:text-xl leading-relaxed`}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                delay: 0.3,
                duration: 0.8,
              },
            },
          }}
        >
          AI-powered analysis that transforms your vision into a structured
          action plan.
        </motion.p>
      </motion.div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.featuresHomePage.map((feature, index) => {
          const ImageComponent = imageMap[feature.image] || null;
          return (
            <motion.div
              key={index}
              className="bg-white hover:scale-[102%] rounded-xl shadow-lg hover:shadow-xl transition duration-300 ease-in-out p-5 md:p-6 text-left border border-gray-100"
              variants={{
                hidden: { y: 15, opacity: 0 },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: {
                    duration: 0.6,
                    type: "spring",
                    stiffness: 150,
                  },
                },
              }}
            >
              {ImageComponent && (
                <Image
                  className="w-8 mb-3"
                  src={ImageComponent}
                  alt={feature.title}
                  width={40} // Required for Next.js Image component
                  height={40}
                />
              )}
              <h3 className="text-lg font-semibold text-gray-700 mb-3">
                {feature.title}
              </h3>
              <p className="text-md text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default FeatureSection;
