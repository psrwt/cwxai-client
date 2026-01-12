import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import {
    SwotIcon,
    LightBolt,
    Alert,
    Crown,
    Skull,
    CheckCircleIcon,
    MinusCircleIcon
} from '@/components/Icons/CustomIcons'; // Ensure these icons are exported
import ShowSourcesBtn from '../ShowSoucesBtn';

export default function SWOT({ data, onShowSources }) { // data here is the swot_analysis object
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const bulletTextColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";

    const swotColorMap = {
        strengths: 'text-green-500',
        weaknesses: 'text-yellow-500',
        opportunities: 'text-blue-500',
        threats: 'text-red-500',
    };

    const swotSections = [
        {
            category: 'strengths',
            title: 'Strengths',
            mainIcon: LightBolt,
            bulletIcon: CheckCircleIcon,
            colorClass: swotColorMap.strengths,
        },
        {
            category: 'weaknesses',
            title: 'Weaknesses',
            mainIcon: Alert,
            bulletIcon: MinusCircleIcon,
            colorClass: swotColorMap.weaknesses,
        },
        {
            category: 'opportunities',
            title: 'Opportunities',
            mainIcon: Crown,
            bulletIcon: CheckCircleIcon,
            colorClass: swotColorMap.opportunities,
        },
        {
            category: 'threats',
            title: 'Threats',
            mainIcon: Skull,
            bulletIcon: MinusCircleIcon,
            colorClass: swotColorMap.threats,
        },
    ];

    // Corrected: Check if the data prop itself exists
    if (!data) {
        return null;
    }

    // Corrected: The data prop *is* the swot_analysis object
    const swotAnalysisData = data;

    return (
        <div className={`p-4 mt-8 border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>

            <div className=' flex items-center justify-between'>
                <div className="flex items-center gap-2 mb-6">
                    <SwotIcon className={`w-6 h-6 flex-shrink-0 md:w-8 md:h-8 mr-1 md:mr-2 ${swotColorMap.opportunities}`} />
                    <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        SWOT Analysis
                    </h1>
                </div>
                <ShowSourcesBtn sectionId='swot_analysis' onShowSources={onShowSources} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:m-5">

                {swotSections.map((section) => {
                    const SectionIcon = section.mainIcon;
                    const BulletIcon = section.bulletIcon;
                    // Corrected: Access the category directly from the data prop
                    const sectionPoints = swotAnalysisData[section.category];

                    if (!sectionPoints || sectionPoints.length === 0) {
                        return null;
                    }

                    return (
                        <div key={section.category} className='my-3 md:my-0 p-2 md:p-4'>
                            <div className="flex items-center gap-2 mb-3">
                                <SectionIcon className={`w-6 h-6 md:w-7 md:h-7 ${section.colorClass}`} />
                                <h3 className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
                                    {section.title}
                                </h3>
                            </div>

                            <ul className="list-none space-y-3 pl-3 md:pl-5">
                                {sectionPoints.map((point, pointIndex) => (
                                    <li key={pointIndex} className="flex items-start">
                                        <BulletIcon className={`flex-shrink-0 md:h-6 mr-2 ${section.colorClass}`} />
                                        <p className={`flex-1 text-sm md:text-base ${bulletTextColorClass}`}>
                                            {point}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}

            </div>

        </div>
    );
}