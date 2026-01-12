
import { useTheme } from "@/context/ThemeContext";
import { motion } from "framer-motion";
import Image from "next/image";

import IdeaIcon from "@/public/assets/images/idea.svg";
import LocationIcon from "@/public/assets/images/location.svg";
import AIIcon from "@/public/assets/images/ai.svg";

const HowItWorksSection = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";

  const imageFilter = isLight ? "none" : "invert(1) brightness(1.2) saturate(1.2)";

  // Arrow SVG component
  const Arrow = ({ className = "" }) => (
    <svg
      className={`w-6 h-6 text-purple-600 transition-transform duration-300 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );

  return (
    <section
      className="w-full px-4 py-16 transition-colors duration-500"
      style={{ backgroundColor: "transparent" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          className={`text-3xl md:text-4xl font-bold mb-10 md:mb-30 ${
            isLight ? "text-black" : "text-white"
          }`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          How CWXAI Works ??
        </motion.h2>

        {/* Steps with arrows */}
        <div className="flex flex-col sm:flex-row justify-center items-center">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center space-y-2 px-4 md:px-20 py-2">
            <Image
              src={IdeaIcon}
              alt="Idea Icon"
              width={50}
              height={50}
              style={{ filter: imageFilter, transition: "filter 0.3s ease" }}
              priority
            />
            <p className={`text-base font-medium ${isLight ? "text-black" : "text-white"}`}>
              You Input<br />The Idea
            </p>
          </div>

          {/* Arrow 1 */}
          <div className="flex justify-center items-center px-2 py-4 sm:py-0 sm:px-4">
            <Arrow className="sm:rotate-0 rotate-90" />
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center space-y-2 px-4 md:px-20 py-2">
            <Image
              src={LocationIcon}
              alt="Location Icon"
              width={50}
              height={50}
              style={{ filter: imageFilter, transition: "filter 0.3s ease" }}
              priority
            />
            <p className={`text-base font-medium ${isLight ? "text-black" : "text-white"}`}>
              Specify Target<br />Location
            </p>
          </div>

          {/* Arrow 2 */}
          <div className="flex justify-center items-center px-2 py-4 sm:py-0 sm:px-4">
            <Arrow className="sm:rotate-0 rotate-90" />
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center space-y-2 px-4 md:px-20 py-2">
            <Image
              src={AIIcon}
              alt="AI Icon"
              width={50}
              height={50}
              style={{ filter: imageFilter, transition: "filter 0.3s ease" }}
              priority
            />
            <p className={`text-base font-medium ${isLight ? "text-black" : "text-white"}`}>
              AI Does the<br />Heavy Lifting
            </p>
          </div>
        </div>

        {/* CTA Button */}
      </div>
    </section>
  );
};

export default HowItWorksSection;
