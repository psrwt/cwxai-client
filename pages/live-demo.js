import { useState } from "react";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import Bubble from "@/components/animation/Bubble";
import Footer from "@/components/Home/Footer";

const LiveDemo = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const router = useRouter();

  const handleDemoClick = () => {
    router.push("/signin");
  };

  const handleDownloadClick = () => {
    window.open(
      "https://drive.google.com/file/d/1ye33IiQO8_XtmZPNWQ8d0zrmggPSFTh9/view?usp=sharing",
      "_blank"
    );
  };

  return (
    <>
      <div className="relative overflow-x-hidden max-w-6xl mx-auto p-8 mt-5">
        {/* Bubble Background */}
        <Bubble length={35} />

        <div className="relative z-10">
          {/* Hero Section */}
          <motion.section
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-4 pb-2 bg-gradient-to-r from-[#8A2BE2] to-purple-500 bg-clip-text text-transparent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
            >
              AI Agents in Action!
            </motion.h1>
            <motion.p
              className="text-lg text-gray-600 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            >
              Experience how our platform transforms your idea into a comprehensive report.
            </motion.p>
          </motion.section>

          {/* Video & Buttons Section */}
          <motion.section
            className="flex flex-col md:flex-row items-center gap-12"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.3 } },
            }}
          >
            {/* Video Container */}
            <motion.div
              className="relative flex-1 w-full"
              variants={{
                hidden: { opacity: 0, x: -50 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="bg-white border border-purple-700 shadow-[0px_0px_27px_1px_#aa28eb] rounded-md overflow-hidden">
                <motion.video
                  preload="auto"
                  onLoadedData={() => setVideoLoaded(true)}
                  autoPlay
                  muted
                  loop
                  playsInline
                  initial={{ opacity: 0 }}
                  animate={{ opacity: videoLoaded ? 1 : 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full rounded-md"
                  src="/assets/videos/livedemovideocwxai.mp4" // Next.js uses public folder for static assets
                >
                  Your browser does not support the video tag.
                </motion.video>
              </div>
            </motion.div>

            {/* Buttons Container */}
            <motion.div
              className="flex flex-col gap-5 w-full md:w-auto"
              variants={{
                hidden: { opacity: 0, x: 50 },
                visible: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-64 px-8 py-4 bg-[#8A2BE2] text-white font-semibold rounded-md transition-colors"
                onClick={handleDemoClick}
              >
                Try the Demo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-64 px-8 py-4 border-2 border-[#8A2BE2] text-[#8A2BE2] font-semibold rounded-md transition-colors"
                onClick={handleDownloadClick}
              >
                Download Report
              </motion.button>
            </motion.div>
          </motion.section>
        </div>
      </div>
      <br />
      <br />
      <Footer />
    </>
  );
};

export default LiveDemo;
