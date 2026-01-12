import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import {
    PorterIcon,
} from '@/components/Icons/CustomIcons';
import ShowSourcesBtn from '../ShowSoucesBtn';

export default function PORTER({ data, onShowSources }) {
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const contentColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const iconColorClass = 'text-violet-600';

    if (!data || Object.keys(data).length === 0) {
        return null;
    }

    const orderedKeys = [
        "threat_of_new_entrants",
        "bargaining_power_of_suppliers",
        "bargaining_power_of_buyers",
        "threat_of_substitutes",
        "industry_rivalry"
    ];

    const forces = orderedKeys
        .map((key) => data[key])
        .filter(Boolean); // Ensures missing keys don’t break rendering

    return (
        <div className={`p-4 mt-8 border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>

            <div className=' flex items-center justify-between'>

                <div className="flex items-center gap-2 mb-6">
                    <PorterIcon className={`w-6 h-6 flex-shrink-0 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} />
                    <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        Porter's Five Forces Analysis
                    </h1>
                </div>
                <ShowSourcesBtn sectionId='porter_analysis' onShowSources={onShowSources} />

            </div>

            <div className="space-y-6 md:m-5 ">
                {forces.map((force, index) => (
                    <div key={index} className='my-3 md:my-0 p-2 md:p-4'>
                        <p className={`text-lg md:text-xl font-semibold mb-1 ${subHeadingColorClass}`}>
                            {force.title}
                        </p>
                        <p className={`text-sm md:text-base pl-3 md:pl-5 ${contentColorClass}`}>
                            {force.content}
                        </p>
                    </div>
                ))}
            </div>

        </div>
    );
}