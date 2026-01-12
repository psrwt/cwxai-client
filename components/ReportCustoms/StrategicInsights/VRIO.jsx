import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import {
    VrioIcon,
    Diamond,
    Sparkle,
    Lock,
    Organization
} from '@/components/Icons/CustomIcons';
import ShowSourcesBtn from '../ShowSoucesBtn';

export default function VRIO({ data, onShowSources }) {
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const contentColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const iconColorClass = 'text-violet-600';

    // Map lowercase keys from data to uppercase for display and map to icons
    const vrioIconMap = {
        'value': Diamond,
        'rarity': Sparkle,
        'imitability': Lock,
        'organization': Organization,
    };

    if (!data || Object.keys(data).length === 0) {
        return null;
    }

    const vrioAnalysisData = data;

    return (
        <div className={`p-4 mt-8 border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>

            <div className='flex justify-between items-center'>
                <div className="flex items-center gap-2 mb-6">
                    <VrioIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} />
                    <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        VRIO Analysis
                    </h1>
                </div>
                <ShowSourcesBtn sectionId='vrio_analysis' onShowSources={onShowSources} />
            </div>

            <div className="space-y-6 md:m-5">
                {['value', 'rarity', 'imitability', 'organization'].map((key) => {
                    // Get the content using the lowercase key
                    const content = vrioAnalysisData[key];
                    // Get the icon using the lowercase key
                    const VrioElementIcon = vrioIconMap[key];
                    // Capitalize the first letter for the displayed title
                    const title = key.charAt(0).toUpperCase() + key.slice(1);


                    if (!title || !content || !VrioElementIcon) return null;

                    return (
                        <div key={key} className='my-3 md:my-0 p-2 md:p-4'>
                            <div className="flex items-center gap-2 mb-2">
                                <VrioElementIcon className={`w-5 h-5 md:w-6 md:h-6 ${iconColorClass}`} />
                                <h3 className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
                                    {title}
                                </h3>
                            </div>
                            <p className={`text-sm md:text-base pl-3 md:pl-5 ${contentColorClass}`}>
                                {content}
                            </p>
                        </div>
                    );
                })}
            </div>

        </div>
    );
}