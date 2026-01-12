
import { motion } from "framer-motion";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { Check } from "lucide-react";
import ValidationReport from "@/public/assets/images/validationreport.svg";
import LiveDataSources from "@/public/assets/images/livedatasources.svg";
import CofounderChatbot from "@/public/assets/images/helpingchatbot.svg";
import { useRouter } from 'next/navigation';

const WhatYouGetSection = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";

  // Icon colors for light/dark with smooth transition
  const checkIconColor = isLight ? "#22c55e" : "#4ade80"; // green-500 / green-400 shades
  // Inside the component
  const router = useRouter();

  // Image filter to invert SVG colors in dark mode for crispness
  // Added slight brightness to avoid dullness
  const imageFilter = isLight
    ? "none"
    : "invert(1) brightness(1.1) saturate(1.2)";

  return (
    <section
      className={`w-full px-4 py-16 sm:py-24 transition-colors duration-500 ${
        isLight ? "bg-transparent text-gray-900" : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold leading-tight"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          What You’ll Get
        </motion.h2>
        <motion.p
          className={`mt-2 text-xl md:text-2xl font-semibold ${
            isLight ? "text-gray-700" : "text-gray-300"
          }`}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          (And Why You’ll Obsess Over It)
        </motion.p>

        {/* Feature Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-10 text-left mx-2">
          {/* Personalised Validation Report */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Image
                src={ValidationReport}
                alt="Validation Icon"
                width={40}
                height={40}
                style={{ filter: imageFilter, transition: "filter 0.3s ease" }}
              />
              <h3 className="text-2xl font-semibold">Personalised Validation Report</h3>
            </div>
            <ul className="space-y-2 text-base">
              <li className="flex items-center gap-2">
                <Check
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color: checkIconColor,
                    transition: "color 0.3s ease",
                  }}
                />
                A deeply structured, founder-first report
              </li>
              <li className="flex items-center gap-2">
                <Check
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color: checkIconColor,
                    transition: "color 0.3s ease",
                  }}
                />
                Tailored to your location with real-time internet data and market
                context
              </li>
              <li className="flex items-center gap-2">
                <Check
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color: checkIconColor,
                    transition: "color 0.3s ease",
                  }}
                />
                Structured like a strategist’s playbook — not a generic AI output
              </li>
            </ul>
          </div>

          {/* Live-Backed Data Sources */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <Image
                src={LiveDataSources}
                alt="Data Sources Icon"
                width={40}
                height={40}
                style={{ filter: imageFilter, transition: "filter 0.3s ease" }}
              />
              <h3 className="text-2xl font-semibold">Sources backed by live data</h3>
            </div>
            <ul className="space-y-2 text-base">
              <li className="flex items-center gap-2">
                <Check
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color: checkIconColor,
                    transition: "color 0.3s ease",
                  }}
                />
                Pulled from the latest market research, regional insights, and startup
                benchmarks
              </li>
              <li className="flex items-center gap-2">
                <Check
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color: checkIconColor,
                    transition: "color 0.3s ease",
                  }}
                />
                Enriched with real-time news, trends, and competitor analysis
              </li>
              <li className="flex items-center gap-2">
                <Check
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color: checkIconColor,
                    transition: "color 0.3s ease",
                  }}
                />
                All sources intelligently referenced, so you cross-check what you act on
              </li>
            </ul>
          </div>

          {/* Cofounder-Level Chatbot */}
          <div className="md:col-span-2 mt-8">
            <div className="flex items-center gap-3 mb-3">
              <Image
                src={CofounderChatbot}
                alt="Chatbot Icon"
                width={40}
                height={40}
                style={{ filter: imageFilter, transition: "filter 0.3s ease" }}
              />
              <h3 className="text-2xl font-semibold">
                Cofounder-Level Chatbot — Built for Thinking, Not Chatting
              </h3>
            </div>
            <ul className="space-y-2 text-base">
              <li className="flex items-center gap-2">
                <Check
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color: checkIconColor,
                    transition: "color 0.3s ease",
                  }}
                />
                Ask follow-up questions on your idea, market, or strategy
              </li>
              <li className="flex items-center gap-2">
                <Check
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color: checkIconColor,
                    transition: "color 0.3s ease",
                  }}
                />
                Get iterative answers like a smart business partner would give
              </li>
              <li className="flex items-center gap-2">
                <Check
                  className="w-5 h-5 flex-shrink-0 mt-1"
                  style={{
                    color: checkIconColor,
                    transition: "color 0.3s ease",
                  }}
                />
                Never vague — always grounded in your actual context
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Button */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <button
           onClick={() => router.push('/signin')}
            className="relative inline-flex items-center justify-center px-6 py-3 rounded-xl text-white font-medium bg-[#8B3DFF] transition duration-300 hover:brightness-110 focus:outline-none">
            <span className="absolute inset-0 rounded-xl blur-xl opacity-70 bg-[#8B3DFF] z-0" />
            <span className="relative z-10">Yes, I Want This Level of Clarity →</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatYouGetSection;
