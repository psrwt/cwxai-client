import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import {
    IndustryInsightsIcon,
    Trends,
    Bulb,
    MarketSize,
    CircularGauge,
    Shield,
    CheckCircleIcon
} from '@/components/Icons/CustomIcons';
import ShowSourcesBtn from '../ShowSoucesBtn';

const IndustryInsights = ({ data, onShowSources }) => {
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const bulletTextColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const iconColorClass = 'text-violet-600';

    if (!data || !data.trends || !data.opportunities || !data.market_size || !data.growth_drivers || !data.key_performance_indicators || !data.competitive_edge) {
        return null;
    }

    const topSectionsToRender = [
        {
            title: "Trends",
            icon: Trends,
            points: data.trends
        },
        {
            title: "Opportunities",
            icon: Bulb,
            points: data.opportunities
        }
    ];

    return (
        <div className={` mt-15 md:mt-20 p-4 border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>
            <div className=' flex items-center justify-between'>
                <div className="flex items-center gap-2 mb-6">
                    <IndustryInsightsIcon
                        className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`}
                    />
                    <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        Industry Insights
                    </h1>
                </div>
                <ShowSourcesBtn sectionId='industry_insights' onShowSources={onShowSources} />
            </div>

            <div className='space-y-7 md:space-y-12 md:m-5'>

                {/* Trends and Opportunities */}
                <div className="flex flex-col md:flex-row md:gap-8 md:p-5">
                    {topSectionsToRender.map((section, index) => {
                        const SectionIcon = section.icon;

                        return (
                            <div key={index} className="flex-1 my-3 md:m-0 p-2 md:p-0">
                                <div className="flex items-center gap-2 mb-4">
                                    <SectionIcon
                                        className={`w-5 h-5 md:w-6 md:h-6 ${iconColorClass}`}
                                    />
                                    <h3 className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
                                        {section.title}
                                    </h3>
                                </div>

                                {section.points && section.points.length > 0 && (
                                    <ul className="list-none space-y-2 md:space-y-3 pl-0">
                                        {section.points.map((point, pointIndex) => (
                                            <li key={pointIndex} className="flex items-start">
                                                <span className={`flex-shrink-0 mr-2 ${bulletTextColorClass}`}>
                                                    •
                                                </span>
                                                <p className={`flex-1 text-sm md:text-base ${bulletTextColorClass}`}>
                                                    {point}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="flex flex-col md:flex-row md:gap-8 md:p-5">

                    <div className="flex-1 space-y-6">

                        {/* Market Size */}
                        <div className='my-3 md:my-0 md:mb-7 p-2 md:p-0'>
                            <div className="flex items-center gap-2 mb-3">
                                <MarketSize className={`w-5 h-5 md:w-6 md:h-6 ${iconColorClass}`} />
                                <h3 className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
                                    Market Size
                                </h3>
                            </div>
                            <div className={`inline-block px-4 py-2 rounded-full text-base md:text-lg font-bold ${theme === "light" ? "bg-gray-200 text-gray-800" : "bg-zinc-800 text-white"}`}>
                                {data.market_size}
                            </div>
                        </div>

                        {/* Growth Drivers */}
                        <div className='my-3 md:m-0 p-2 md:p-0'>
                            <h3 className={`text-lg md:text-xl font-semibold mb-4 ${subHeadingColorClass}`}>
                                Growth Drivers
                            </h3>
                            {data.growth_drivers && data.growth_drivers.length > 0 && (
                                <ul className="list-none space-y-2 md:space-y-3 pl-0">
                                    {data.growth_drivers.map((driver, index) => (
                                        <li key={index} className="flex items-start">
                                            <CheckCircleIcon className={`flex-shrink-0 w-5 h-5 md:w-6 md:h-6 mr-2 text-[#0FB314]`} />
                                            <p className={`flex-1 text-sm md:text-base ${bulletTextColorClass}`}>
                                                {driver}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    <div className="flex-1 space-y-6">

                        {/* Key Performance Indicators */}
                        <div className='my-3 md:my-0 md:mb-7 p-2 md:p-0'>
                            <div className="flex items-center gap-2 mb-3">
                                <CircularGauge className={`w-5 h-5 md:w-6 md:h-6 ${iconColorClass}`} />
                                <h3 className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
                                    Key Performance Indicators (KPIs)
                                </h3>
                            </div>
                            {data.key_performance_indicators && data.key_performance_indicators.length > 0 && (
                                <ul className="list-none space-y-1 md:space-y-3 pl-0">
                                    {data.key_performance_indicators.map((kpi, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className={`flex-shrink-0 mr-2 ${bulletTextColorClass}`}>
                                                •
                                            </span>
                                            <p className={`flex-1 text-sm md:text-base ${bulletTextColorClass}`}>
                                                {kpi}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Competitive Edge */}
                        <div className='my-3 md:m-0 p-2 md:p-0'>
                            <div className="flex items-center gap-2 mb-3">
                                <Shield className={`w-5 h-5 md:w-6 md:h-6 ${iconColorClass}`} />
                                <h3 className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
                                    Competitive Edge
                                </h3>
                            </div>
                            {data.competitive_edge && data.competitive_edge.length > 0 && (
                                <ul className="list-none space-y-1 md:space-y-3 pl-0">
                                    {data.competitive_edge.map((edge, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className={`flex-shrink-0 mr-2 ${bulletTextColorClass}`}>
                                                •
                                            </span>
                                            <p className={`flex-1 text-sm md:text-base ${bulletTextColorClass}`}>
                                                {edge}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default IndustryInsights;