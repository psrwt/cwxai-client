import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import {
    PestelIcon,
    CatwoeIcon,
    Diamond
} from '@/components/Icons/CustomIcons';
import ShowSourcesBtn from '../ShowSoucesBtn';

export default function PESTEL({ data, title, onShowSources }) {
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const contentColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const iconColorClass = 'text-violet-600';

    // Map lowercase keys from data to uppercase for display and map to icons
    const IconMap = {
        'political': Diamond,
        'economic': Diamond,
        'social': Diamond,
        'technological': Diamond,
        'environmental': Diamond,
        'legal': Diamond,
        "Customers": Diamond,
        "Actors": Diamond,
        "Transformation Process": Diamond,
        "Worldview": Diamond,
        "Owner": Diamond,
        "Environmental Constraints": Diamond
    };

    if (!data || Object.keys(data).length === 0) {
        return null;
    }

    const AnalysisData = data;

    return (
        <div className={`p-4 mt-8 border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>

            <div className=' flex items-center justify-between'>

                <div className="flex items-center gap-2 mb-6">
                    {
                        title === "pestel_analysis" ?
                            <PestelIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} />
                            :
                            <CatwoeIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} />
                    }
                    <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        {title === "pestel_analysis" ? <p>PESTEL Analysis</p> : <p>CATWOE Analysis</p>}
                    </h1>
                </div>
                <ShowSourcesBtn sectionId={title} onShowSources={onShowSources} />

            </div>

            <div className="space-y-6 md:m-5 grid md:grid-cols-2">
                {(title === "pestel_analysis"
                    ? ["political", "economic", "social", "technological", "environmental", "legal"]
                    : ["Customers", "Actors", "Transformation Process", "Worldview", "Owner", "Environmental Constraints"]
                ).map((key) => {
                    // Get the content using the lowercase key
                    const content = AnalysisData[key];
                    // Get the icon using the lowercase key
                    const ElementIcon = IconMap[key];
                    // Capitalize the first letter for the displayed title
                    const title = key.charAt(0).toUpperCase() + key.slice(1);


                    if (!title || !content || !ElementIcon) return null;

                    return (
                        <div key={key} className='my-3 md:my-0 p-2 md:p-4'>
                            <div className="flex items-center gap-2 mb-2">
                                <ElementIcon className={`w-5 h-5 md:w-6 md:h-6 text-blue-500`} />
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