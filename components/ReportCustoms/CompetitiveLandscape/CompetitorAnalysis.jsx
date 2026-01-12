import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import {
    SearchZoomIcon,
    CheckCircleIcon
} from '@/components/Icons/CustomIcons';

import RadarChart from '../RadarChart';
import ShowSourcesBtn from '../ShowSoucesBtn';

export default function CompetitiveAnalysis({ data, onShowSources }) {
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const contentColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const iconColorClass = 'text-violet-500';
    const competitorCardBgClass = theme === "light" ? " border-gray-200" : "border-gray-900";
    const differentiationCardBgClass = theme === "light" ? "border-gray-200" : "border-gray-900";

    if (!data || !data.competitors || !data.differentiation_strategy || !Array.isArray(data.competitors) || !Array.isArray(data.differentiation_strategy.points)) {
        return null;
    }

    return (
        <div className={`p-4 mt-8 border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>

            <div className=' flex items-center justify-between'>
                
            <div className="flex items-center gap-2 mb-6">
                <SearchZoomIcon className={`w-6 h-6 md:w-8 md:h-8 flex-shrink-0 mr-1 md:mr-2 ${iconColorClass}`} />
                <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                    Competitor's Analysis
                </h1>
            </div>
                <ShowSourcesBtn sectionId='competitor_analysis' onShowSources={onShowSources} />

            </div>

            <div className="space-y-6 md:m-5">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:p-5">
                    {data.competitors.map((competitor, index) => (
                        <div key={index} className={`flex-1 my-3 md:my-0 p-2 md:p-4 border rounded-xl ${competitorCardBgClass}`}>
                            <h3 className={`text-lg md:text-xl font-semibold mb-4 ${subHeadingColorClass}`}>
                                {competitor.name}
                            </h3>
                            <ul className="list-none space-y-3 pl-2">
                                {competitor.details && competitor.details.map((detail, detailIndex) => (
                                    <li key={detailIndex} className="flex items-start gap-2">
                                        <span className={`flex-shrink-0 w-3 h-3 mt-1 bg-violet-500 rounded-sm`}></span>
                                        <p className={`flex-1 text-sm md:text-base ${contentColorClass}`}>
                                            {detail}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <RadarChart data={data.competitors_comparison_metrics} />

                <div className={`mt-10 md:my-0 p-2 md:p-4 border rounded-xl ${differentiationCardBgClass}`}>
                    <h3 className={`text-lg md:text-xl font-semibold mb-4 ${subHeadingColorClass}`}>
                        {data.differentiation_strategy.title}
                    </h3>
                    {data.differentiation_strategy.points && data.differentiation_strategy.points.length > 0 && (
                        <ul className="list-none space-y-4 md:pl-2">
                            {data.differentiation_strategy.points.map((point, index) => (
                                <li key={index} className="flex items-start gap-2">
                                    <CheckCircleIcon className={`flex-shrink-0 w-5 h-5 md:w-6 md:h-6 text-blue-500`} />
                                    <p className={`flex-1 text-sm md:text-base ${contentColorClass}`}>
                                        {point}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

            </div>

        </div>
    );
}