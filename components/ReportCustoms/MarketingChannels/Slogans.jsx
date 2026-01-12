import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { MessageIcon } from '@/components/Icons/CustomIcons';

export default function Slogans({ data }) {
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const contentColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const iconColorClass = 'text-violet-500';
    const borderColorClass = theme === "light" ? "border-gray-300" : "border-gray-700";

    if (!data || !data.slogans || !Array.isArray(data.slogans)) {
        return null;
    }

    return (
        <div className={`p-4 mt-8 border rounded-2xl ${borderColorClass} ${theme === "light" ? "text-black" : "text-white"}`}>

            <div className=' flex items-center justify-between'>

                <div className="flex items-center gap-2 mb-6">
                    <MessageIcon className={` mr-1 md:mr-2 ${iconColorClass}`} />
                    <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        SLOGANS
                    </h1>
                </div>

            </div>

            <p className={`mb-6 text-sm md:text-base ${contentColorClass}`}>
                {data.headline}
            </p>

            <div className="space-y-6 md:m-5">
                {data.slogans.map((slogan, index) => (
                    <div className='my-3 md:my-0 p-2 md:p-4' key={index}>
                        <p className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
                            {index + 1}. {slogan.text}
                        </p>
                        <p className={`text-sm md:text-base ${contentColorClass} p-2 md:p-4`}>
                            <span className="font-semibold">Reasoning:</span> {slogan.reasoning}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}