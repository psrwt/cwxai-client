"use client"; // Ensures this component runs on the client side

import Image from "next/image"; // Next.js optimized image handling
import data from "@/Data/data"
import { useTheme } from "@/context/ThemeContext";

import IdeaLogo from "@/public/assets/images/feature_logo/idea.png"
import WebLogo from "@/public/assets/images/feature_logo/web.png";
import ReportLogo from "@/public/assets/images/feature_logo/report.png";
import AssistantLogo from "@/public/assets/images/feature_logo/assistant.png";
import SeoLogo from "@/public/assets/images/feature_logo/seo.png";
import ExportLogo from "@/public/assets/images/feature_logo/export.png";
import PricingLogo from "@/public/assets/images/feature_logo/pricing.png";
import LinkLogo from "@/public/assets/images/feature_logo/link.png";
import AccessibleLogo from "@/public/assets/images/feature_logo/cross-platform.png";
import DashboardLogo from "@/public/assets/images/feature_logo/dashboard.png";

// Image mapping
const imageMap = {
    IdeaLogo,
    WebLogo,
    ReportLogo,
    AssistantLogo,
    SeoLogo,
    ExportLogo,
    PricingLogo,
    LinkLogo,
    AccessibleLogo,
    DashboardLogo,
};

export default function MobileFeaturesView() {
    const { theme } = useTheme();

    return (
        <div className={theme === "light" ? "text-black" : "text-white"}>
            <div className="mt-8 mb-4 text-center">
                <div className="font-bold text-2xl sm:text-3xl mb-2">
                    Features you <span className="text-[#8A2BE2]">Expect</span>
                </div>
                <div className={`${theme === "light" ? "text-gray-700" : "text-gray-300"} sm:text-lg`}>
                    <span>The Magic of AI-Powered Research at Your Fingertips</span>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5">
                {data.featuresMobileView.map((feature, index) => {
                    const imageSrc = imageMap[feature.image];

                    return (
                        <div
                            key={index}
                            className={`${
                                theme === "light"
                                    ? "hover:shadow-lg hover:shadow-purple-200"
                                    : "hover:shadow-sm hover:shadow-purple-600"
                            } px-4 py-3 text-left mb-4 rounded-md max-w-sm mx-auto h-auto shadow-none transition-all duration-400 cursor-pointer hover:scale-102`}
                        >
                            <div>
                                {imageSrc && (
                                    <Image
                                        className="h-8 mb-1 md:mb-2"
                                        src={imageSrc}
                                        alt={feature.feature}
                                        width={32}
                                        height={32}
                                    />
                                )}
                                <h3 className="text-md font-semibold mb-2">{feature.feature}</h3>
                            </div>

                            <p className={`${theme === "light" ? "text-gray-700" : "text-gray-400"} text-sm`}>
                                {feature.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
