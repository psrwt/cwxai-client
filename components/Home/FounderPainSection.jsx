import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext";

const FounderPainSection = () => {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section className="w-full px-4 py-16 sm:py-20 bg-transparent">
      <div className="max-w-6xl mx-auto text-center">
        {/* Title */}
        <motion.h2
          className={`text-3xl sm:text-4xl md:text-5xl font-extrabold ${
            isLight ? "text-gray-900" : "text-white"
          }`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          😵 The Pain Every Founder Feels
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className={`mt-4 text-lg sm:text-xl ${
            isLight ? "text-gray-700" : "text-gray-300"
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          I have an idea. But is it actually worth building?
        </motion.p>

        {/* Grid Section */}
        <motion.div
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {/* Card Component */}
          {[
            {
              title: "What most founders do:",
              colorLight: "from-red-100/70 to-red-300/70",
              colorDark: "from-red-900/30 to-red-950/30",
              textColor: "text-red-100",
              borderColor: "border-red-700",
              items: [
                {
                  title: "Build before validating",
                  desc: "→ Spend weeks coding features no one may need.",
                },
                {
                  title: "Rely on vague feedback",
                  desc: "→ Ask friends or family who say “it sounds cool.”",
                },
                {
                  title: "Pitch without clarity",
                  desc:
                    "→ Struggle to explain their value, customer, or market.",
                },
              ],
            },
            {
              title: "What smart founders do:",
              colorLight: "from-purple-100/70 to-purple-300/70",
              colorDark: "from-purple-900/30 to-purple-950/30",
              textColor: "text-purple-100",
              borderColor: "border-purple-700",
              items: [
                {
                  title: "Validate before building",
                  desc: "→ Get 20+ strategic signals in minutes – risk-free.",
                },
                {
                  title: "Think with structure",
                  desc: "→ Use frameworks like SWOT, GTM to guide decisions.",
                },
                {
                  title: "Pitch with confidence",
                  desc:
                    "→ Use your CWxAI report to communicate clearly with teams, mentors, or investors.",
                },
              ],
            },
          ].map((card, index) => (
            <div
              key={index}
              className={`
                group transition duration-300 ease-in-out 
                rounded-xl p-6 sm:p-8 text-left shadow-xl border 
                backdrop-blur-md bg-gradient-to-br
                ${
                  isLight
                    ? `${card.colorLight} ${card.borderColor} text-gray-800`
                    : `${card.colorDark} ${card.borderColor} ${card.textColor}`
                }
                hover:shadow-2xl hover:scale-[1.02] hover:from-red/70 hover:to-white/5
              `}
            >
              <h3 className="text-xl sm:text-2xl font-semibold mb-4">
                {card.title}
              </h3>
              <ol className="space-y-4 text-base sm:text-lg font-medium list-decimal list-inside">
                {card.items.map((item, idx) => (
                  <li key={idx}>
                    <strong>{item.title}</strong>
                    <p className="text-sm ml-4 mt-1 opacity-80">{item.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FounderPainSection;
