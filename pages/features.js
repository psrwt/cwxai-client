import Link from "next/link";
import MobileFeaturesView from "@/components/Features/MobileFeaturesView";
import Footer from "@/components/Home/Footer";
import Bubble from "@/components/animation/Bubble";
import { useTheme } from "@/context/ThemeContext";

export default function Features() {
  const { theme } = useTheme();

  return (
    <>
      <Bubble length={30} />

      {/* Features Section */}
      <MobileFeaturesView />

      {/* Closing Section */}
      <section className={`py-10 px-6 text-center ${theme === "light" ? "text-black" : "text-white"}`}>
        <h2 className="text-2xl md:text-3xl font-bold">
          Ready to <span className="text-[#8A2BE2]">Elevate</span> Your <span className="text-[#8A2BE2]">Research</span>?
        </h2>
        <p className={`${theme === "light" ? "text-gray-700" : "text-gray-400"} text-md md:text-lg mt-3`}>
          Sign up today and experience AI-powered research like never before!
        </p>
        <div className="relative inline-flex items-center justify-center gap-4 group mt-5">
          <div className="absolute inset-0 duration-1000 opacity-60 transition-all bg-gradient-to-r from-indigo-500 via-pink-500 to-yellow-400 rounded-xl blur-lg filter group-hover:opacity-100 group-hover:duration-200"></div>
          <Link
            href="/signin"
            className="group relative inline-flex items-center justify-center border border-purple-500 text-base rounded-xl bg-gray-900 px-8 py-3 font-semibold text-white transition-all duration-200 hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5 hover:shadow-gray-600/30"
          >
            Get Started
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
