// this is child section component
import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { TargetIcon, MarketingIcon, NetworkIcon, UspIcon } from '@/components/Icons/CustomIcons';
import ShowSourcesBtn from '../ShowSoucesBtn';

const ICON_MAP = {
    'Strategy': <TargetIcon className="text-violet-600" />,
    'Marketing Strategy': <MarketingIcon className="text-violet-600" />,
    'Social Media Strategy': <NetworkIcon className="text-violet-600" />,
    'Go to Market Strategy': <UspIcon className="text-violet-600" />
};

const StrategyBlockItem = ({ item, textColorClass, subHeadingColorClass }) => {
    if (typeof item === 'string') {
        return (
            <li className={`flex items-start before:content-['•'] before:mr-2 before:text-violet-600 ${textColorClass} text-sm md:text-base`}>
                <span className="flex-1">{item}</span>
            </li>
        );
    }

    if (typeof item === 'object' && item?.subtitle && item?.text) {
        return (
            <li className={`flex items-center gap-2 pl-1 md:pl-3 ${textColorClass} text-sm md:text-base`}>
                <span className="flex-shrink-0 w-3 h-3 bg-blue-500 rounded-sm"></span>
                <span className="flex-1">
                    <strong className={`${subHeadingColorClass} text-sm md:text-base`}>{item.subtitle}:</strong> {item.text}
                </span>
            </li>
        );
    }

    return null;
};

const StrategyBlock = ({ block, textColorClass, subHeadingColorClass }) => {
    if (block.text !== undefined) {
        return (
            <div>
                <p className={`font-semibold mb-1 ${subHeadingColorClass} text-base md:text-lg`}>{block.label}:</p>
                <p className={`${textColorClass} text-sm md:text-base`}>{block.text}</p>
            </div>
        );
    }

    if (Array.isArray(block.items)) {
        return (
            <div>
                <p className={`font-semibold mb-1 ${subHeadingColorClass} text-base md:text-lg`}>{block.label}:</p>
                <ul className="list-none p-0 m-0 space-y-2">
                    {block.items.map((item, index) => (
                        <StrategyBlockItem
                            key={index}
                            item={item}
                            textColorClass={textColorClass}
                            subHeadingColorClass={subHeadingColorClass}
                        />
                    ))}
                </ul>
            </div>
        );
    }

    return null;
};

export default function SectionContainer({sectionKey, data, onShowSources }) {
    const { theme } = useTheme();

    const textColorClass = theme === "light" ? "text-gray-700" : "text-gray-300";
    const headingColorClass = theme === "light" ? "text-gray-900" : "text-white";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";

    if (!data || typeof data.title !== 'string' || !Array.isArray(data.blocks)) {
        return null;
    }

    const subsection = data;
    const Icon = ICON_MAP[subsection.title] || null;

    // Determine the grid layout class based on the JSON data
    const blocksContainerClasses = subsection.gridDisplay
        ? "grid md:grid-cols-2 gap-8" // Apply grid for 2 columns on medium screens and up
        : "space-y-8"; // Use vertical spacing for non-grid layout

    return (
        <div className={`p-4 my-8 border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>

            <div className=' flex items-center justify-between'>
                <div className="flex items-center gap-2 mb-6">
                    {Icon}
                    <h2 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        {subsection.title}
                    </h2>
                </div>
                <ShowSourcesBtn sectionId={sectionKey} onShowSources={onShowSources} />
            </div>
            {/* Apply conditional classes to the blocks container */}
            <div className={`${blocksContainerClasses} my-3 md:my-5 p-2 md:p-4 `}>
                {subsection.blocks.map((block, idx) => {
                    if (!block?.label || (block.text === undefined && !Array.isArray(block.items))) return null;

                    return (
                        <StrategyBlock
                            key={idx}
                            block={block}
                            textColorClass={textColorClass}
                            subHeadingColorClass={subHeadingColorClass}
                        />
                    );
                })}
            </div>
        </div>
    );
}