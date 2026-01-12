import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { MarketingIcon, StarIcon } from '@/components/Icons/CustomIcons'; // Replace with appropriate icon
import ShowSourcesBtn from '../ShowSoucesBtn';

export default function Channels({ data, onShowSources }) {
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const contentColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const iconColorClass = 'text-violet-500';
    const cardBorderClass = theme === "light" ? "border-gray-200" : "border-gray-900";

    if (!data || !data.channel_recommendations || !Array.isArray(data.channel_recommendations)) {
        return null;
    }

    return (
        <div className={`p-4 mt-8 border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>

            <div className=' flex items-center justify-between'>

                <div className="flex items-center gap-2 mb-6">
                    <MarketingIcon className={` mr-1 md:mr-2 ${iconColorClass}`} />
                    <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        Marketing Channels
                    </h1>
                </div>
                <ShowSourcesBtn sectionId='channels' onShowSources={onShowSources} />

            </div>

            <p className={`mb-6 text-sm md:text-base ${contentColorClass}`}>
                {data.headline}
            </p>

            <div className=" md:m-5 space-y-6 md:space-y-0 md:grid md:grid-cols-3 md:gap-6">
                {data.channel_recommendations.map((channel, index) => (
                    <div key={index} className={` my-3 md:my-0 p-2 md:p-4 border rounded-xl ${cardBorderClass}`}>
                        {channel.title && <h3 className={`text-lg font-semibold mb-2 ${subHeadingColorClass}`}>
                            {channel.title}
                        </h3>}
                        {channel.platform && <p className={`text-base mb-3 ${contentColorClass}`}>
                            <span className="font-semibold  ">Platform:</span> {channel.platform}
                        </p>}
                        {channel.strategy && <p className={`text-base mb-3 ${contentColorClass}`}>
                            <span className="font-semibold">Strategy:</span> {channel.strategy}
                        </p>}

                        {typeof channel.roi_ranking === 'number' && channel.roi_ranking > 0 && (
                            <p className={`text-base mb-3 ${contentColorClass}`}>
                                <span className="font-semibold mr-2">ROI Ranking:</span>
                                {[...Array(channel.roi_ranking)].map((_, i) => (
                                    <StarIcon
                                        key={i}
                                        width="16"
                                        height="16"
                                        className="inline-block mr-1 text-yellow-500"
                                    />
                                ))}
                            </p>
                        )}

                        {channel.budget && <p className={`text-base mb-3 ${contentColorClass}`}>
                            <span className="font-semibold">Budget:</span> {channel.budget}
                        </p>}
                        
                        {Array.isArray(channel.best_practices) && channel.best_practices.length > 0 && (
                            <>
                                <p className={`text-base mb-3 ${contentColorClass}`}>
                                    <span className="font-semibold">Best practices:</span>
                                </p>
                                <ul className="list-none space-y-2 pl-2">
                                    {channel.best_practices.map((tip, tipIndex) => (
                                        <li key={tipIndex} className="flex items-start gap-2">
                                            <span className="flex-shrink-0 w-2.5 h-2.5 mt-1 bg-violet-500 rounded-sm"></span>
                                            <p className={`text-sm ${contentColorClass}`}>{tip}</p>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
