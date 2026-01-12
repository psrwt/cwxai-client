import React from 'react'
import { CheckCircleIcon, KeyInsightsIcon } from '@/components/Icons/CustomIcons'
import { useTheme } from '@/context/ThemeContext';
import ShowSourcesBtn from '../ShowSoucesBtn';

export const KeyInsights = ({ data, onShowSources }) => {
    const iconColorClass = 'text-violet-600';

    const { theme } = useTheme();

    return (
        <div className='mt-10 md:mt-5'>
            {/* key insights */}
            <div className=' flex justify-between items-center'>
                <div className="flex items-center gap-2 ">
                    <KeyInsightsIcon
                        className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`}
                    />
                    <h1 className={`text-xl md:text-2xl font-semibold ${theme === "light" ? "text-gray-900" : "text-gray-200"}`}>
                        Key Insights
                    </h1>
                </div>

                <ShowSourcesBtn sectionId='key_insights' onShowSources={onShowSources} />
            </div>

            <div className="space-y-5 mt-6  px-5">
                {data.map((insight, idx) => (
                    <div key={idx} className="flex items-start">
                        <CheckCircleIcon className={`flex-shrink-0 w-5 h-5 md:w-6 md:h-6 mr-2 text-violet-600`} />

                        <div className="flex-1">
                            <p className={`text-sm md:text-base ${theme === "light" ? "text-gray-800" : "text-gray-200"}`}>
                                <span className="font-semibold text-base md:text-lg">{insight.title}:</span>{" "}
                                <span className={`${theme === "light" ? "text-gray-700" : "text-[#c2c2c2]"}`}>
                                    {insight.content}
                                </span>
                            </p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}
