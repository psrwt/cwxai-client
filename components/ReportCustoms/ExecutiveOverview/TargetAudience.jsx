import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { TargetAudienceIcon } from '@/components/Icons/CustomIcons';

const TargetAudience = ({ data }) => {
    const { theme } = useTheme();

    const labelTextColor = theme === "light" ? "text-gray-800" : "text-white";
    const labelDescriptionColor = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const iconColorClass = 'text-violet-600';
    const cardBgColor = theme === "light" ? "bg-gray-100" : "bg-[#0B1220]";

    if (!data ) return null;

    return (
        <>
            <div className='mt-5 p-4'>
                <div className="flex items-center gap-2 ">
                    <TargetAudienceIcon
                        className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`}
                    />
                    <h1 className={`text-xl md:text-2xl font-semibold ${theme === "light" ? "text-gray-900" : "text-gray-200"}`}>
                        Target Audience
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 md:m-5">
                    {data?.map((audience, index) => (
                        <div
                            key={index}
                            className={`border-[0.5px] rounded-xl my-3 md:m-5 p-2 md:p-4 ${cardBgColor} ${theme === "light" ? "text-black border-gray-200" : "text-white border-gray-900"}`}
                        >
                            <h2 className={`font-semibold text-base md:text-lg mb-2 ${labelTextColor}`}>
                                {audience.title}
                            </h2>
                            <ul className="list-disc pl-4 space-y-1">
                                {audience.points.map((point, i) => (
                                    <li key={i} className={`${labelDescriptionColor} text-sm md:text-base`}>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                
            </div>
        </>
    );
};

export default TargetAudience;