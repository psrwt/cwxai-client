import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import {
    VentureInsightsIcon,
    UspIcon,
    CheckCircleIcon
} from '@/components/Icons/CustomIcons';
import ShowSourcesBtn from '../ShowSoucesBtn';

export default function Section2({ data, onShowSources }) {
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const contentColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const bulletPointColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const iconColorClass = 'text-violet-600';
    const cardBgClass = theme === "light" ? "border-gray-200" : "border-gray-900";

    if (!data || data.length === 0 || !data.venture_insights || !Array.isArray(data.venture_insights) || !data.usp || !Array.isArray(data.usp)) {
        return null;
    }

    const subsectionData = data;
    const ventureInsightsData = subsectionData.venture_insights;
    const uspData = subsectionData.usp;

    return (
        <div className="p-4 mt-">

            <div className={`my-20 ${theme === "light" ? "text-black" : "text-white"}`}>
                <div className=' flex items-center justify-between'>

                    <div className="flex items-center gap-2 mb-6">
                        <VentureInsightsIcon className={`w-6 h-6 md:w-8 md:h-8 flex-shrink-0 mr-1 md:mr-2 ${iconColorClass}`} />
                        <h2 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                            Venture Insights
                        </h2>
                    </div>
                    <ShowSourcesBtn sectionId='venture_insights' onShowSources={onShowSources} />

                </div>

                <div className="space-y-6 md:m-5">
                    {ventureInsightsData.map((insightItem, index) => (
                        <div key={index} className={`my-3 md:my-5 p-2 md:p-4 border rounded-xl ${cardBgClass}`}>
                            <h3 className={`text-lg md:text-xl font-semibold mb-4 ${subHeadingColorClass}`}>
                                {insightItem.title}
                            </h3>
                            {insightItem.points && insightItem.points.length > 0 && (
                                <ul className="list-none space-y-3 pl-2">
                                    {insightItem.points.map((point, pointIndex) => (
                                        <li key={pointIndex} className="flex items-start gap-2">
                                            {/* <CheckCircleIcon className={`flex-shrink-0 w-5 h-5 md:w-6 md:h-6 ${iconColorClass}`} /> */}
                                            <span className={`flex-shrink-0 w-3 h-3 mt-1 bg-violet-500 rounded-sm`}></span>
                                            <p className={`flex-1 text-sm md:text-base ${bulletPointColorClass}`}>
                                                {point}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className={`${theme === "light" ? "text-black" : "text-white"}`}>
                <div className=' flex items-center justify-between'>

                    <div className="flex items-center gap-2 mb-6">
                        <UspIcon className={`w-6 h-6 md:w-8 md:h-8 flex-shrink-0 mr-1 md:mr-2 ${iconColorClass}`} />
                        <h2 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                            Unique Selling Proposition (USP)
                        </h2>
                    </div>
                    <ShowSourcesBtn sectionId='usp' onShowSources={onShowSources} />

                </div>

                <div className="space-y-6 md:m-5">
                    {uspData.map((uspItem, index) => (
                        <div key={index} className={`my-3 md:my-5 p-2 md:p-4 border rounded-xl ${cardBgClass}`}>
                            <h3 className={`text-lg md:text-xl font-semibold mb-4 ${subHeadingColorClass}`}>
                                {uspItem.title}
                            </h3>
                            {uspItem.points && uspItem.points.length > 0 && (
                                <ul className="list-none space-y-3 pl-2">
                                    {uspItem.points.map((point, pointIndex) => (
                                        <li key={pointIndex} className="flex items-start gap-2">
                                            {/* <CheckCircleIcon className={`flex-shrink-0 w-5 h-5 md:w-6 md:h-6 ${iconColorClass}`} /> */}
                                            <span className={`flex-shrink-0 w-3 h-3 mt-1 bg-violet-500 rounded-sm`}></span>
                                            <p className={`flex-1 text-sm md:text-base ${bulletPointColorClass}`}>
                                                {point}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}