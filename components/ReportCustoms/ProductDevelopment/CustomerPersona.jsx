import React from 'react';
import Image from 'next/image';
import { useTheme } from '@/context/ThemeContext';
import { CustomerPersonaIcon } from '@/components/Icons/CustomIcons';
import MaleLogo from '@/public/assets/images/avatar/man.png';
import FemaleLogo from '@/public/assets/images/avatar/woman.png';
import ShowSourcesBtn from '../ShowSoucesBtn';

// Renders label + list of items
const PersonaListItem = ({ label, items, subHeadingColorClass, textColorClass }) => (
    (!items || items.length === 0) ? null : (
        <div>
            <p className={`font-semibold mb-1 ${subHeadingColorClass}`}>{label}:</p>
            <ul className="list-none p-0 m-0">
                {items.map((item, index) => (
                    <li
                        key={index}
                        className={`mb-1 text-sm md:text-base flex items-start before:content-['•'] before:mr-2 before:text-violet-600 ${textColorClass}`}
                    >
                        <span className="flex-1">{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
);


export default function CustomerPersona({ data, onShowSources }) {
    const { theme } = useTheme();

    const textColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const borderColorClass = theme === "light" ? "border-gray-300" : "border-gray-700";
    const sectionBgClass = theme === "light" ? "bg-white" : "";

    const avatarSrc = data.demographics.gender === "Female" ? FemaleLogo : MaleLogo;

    return (
        <div className={`p-4 my-8 border rounded-2xl ${textColorClass} ${borderColorClass}`}>
            {/* Header */}
            <div className=' flex items-center justify-between border-b border-dashed'>

                <div className="flex items-center gap-2 mb-6">
                    <CustomerPersonaIcon className="w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 text-violet-600" />
                    <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        Customer Persona
                    </h1>
                </div>
                <ShowSourcesBtn sectionId='customer_persona' onShowSources={onShowSources} />
            </div>

            {/* Layout */}
            <div className="flex flex-col md:flex-row gap-8 md:m-5">

                {/* Left Column */}
                <div className="md:w-5/12 md:p-4 flex flex-col items-center md:items-start">
                    <div className="mb-6 mt-3 rounded-full overflow-hidden border-4 border-violet-600 p-1">
                        <Image
                            src={avatarSrc}
                            alt={`${data.name}'s avatar`}
                            width={150}
                            height={150}
                            className="rounded-full object-cover w-32 h-32 md:w-40 md:h-40"
                        />
                    </div>
                    <div className="text-center md:text-left mb-6">
                        <h2 className={`text-2xl md:text-3xl font-bold mb-1 ${headingColorClass}`}>{data.name}</h2>
                    </div>
                    <div className="w-full">
                        <h3 className={` text-lg md:text-lg font-semibold mb-3 ${subHeadingColorClass}`}><span className="text-xl">{data.demographics.emoji}</span> Demographics</h3>
                        <div className="space-y-2 text-sm  md:text-base">
                            <p><span className={`font-semibold ${subHeadingColorClass}`}>Age Range:</span> {data.demographics.ageRange}</p>
                            <p><span className={`font-semibold ${subHeadingColorClass}`}>Gender:</span> {data.demographics.gender}</p>
                            <p><span className={`font-semibold ${subHeadingColorClass}`}>Location:</span> {data.demographics.location}</p>
                            <p><span className={`font-semibold ${subHeadingColorClass}`}>Income Level:</span> {data.demographics.incomeLevel}</p>
                            <p><span className={`font-semibold ${subHeadingColorClass}`}>Employment Status:</span> {data.demographics.employmentStatus}</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Dynamic Sections */}
                <div className="md:w-7/12 md:p-4 space-y-8">
                    {data.sections.map((section, sectionIdx) => (
                        <div
                            key={sectionIdx}
                            className={`p-4 rounded-lg border ${borderColorClass} ${sectionBgClass}`}
                        >
                            <h3 className={`text-base md:text-lg font-semibold mb-4 flex items-center gap-2 ${subHeadingColorClass}`}>
                                <span className="text-xl">{section.emoji}</span>
                                {section.title}
                            </h3>
                            <div className="space-y-4">
                                {section.groups.map((group, groupIdx) => (
                                    <PersonaListItem
                                        key={groupIdx}
                                        label={group.label}
                                        items={group.items}
                                        subHeadingColorClass={subHeadingColorClass}
                                        textColorClass={textColorClass}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}
