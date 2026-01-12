import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { DollarSignIcon, CheckCircleIcon } from '@/components/Icons/CustomIcons';

export default function RevenueFunding({ data }) {
  const { theme } = useTheme();

  const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
  const valueBoxBgClass = theme === "light" ? "bg-gray-200 text-gray-800" : "bg-zinc-800 text-white";
  const contentColorClass = theme === "light" ? "text-gray-700" : "text-gray-400";
  const iconColorClass = 'text-violet-600';
  const cardBgClass = theme === "light" ? "border-gray-300" : "border-gray-700";

  if (!data || !data.blocks || !Array.isArray(data.blocks) || data.blocks.length === 0) {
    return null;
  }

  return (
    <div className="p-4 ">
      <div className="flex flex-col md:flex-row gap-6 md:m-5">
        {data.blocks.map((block, index) => {
          const BlockIcon = DollarSignIcon;

          if (!block.top_section || !block.top_section.title || !block.top_section.value || !block.bottom_section || !block.bottom_section.title || !Array.isArray(block.bottom_section.points)) {
            return null;
          }

          return (
            <div key={index} className={`flex-1 my-3 md:my-0 p-2 md:p-4 border rounded-xl ${cardBgClass}`}>
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <BlockIcon className={`w-5 h-5 md:w-6 md:h-6 ${iconColorClass}`} />
                  <h3 className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
                    {block.top_section.title}
                  </h3>
                </div>
                <div className={`inline-block ml-3 md:ml-5 px-4 py-2 rounded-full text-lg font-bold ${valueBoxBgClass}`}>
                  {block.top_section.value}
                </div>
              </div>

              <div className='pl-2'>
                <div className="flex items-center gap-2 mb-3">
                  <h3 className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
                    {block.bottom_section.title}
                  </h3>
                </div>
                {block.bottom_section.points.length > 0 && (
                  <ul className="list-none space-y-2">
                    {block.bottom_section.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex gap-2 items-center">
                        {/* <span className={`flex-shrink-0 mr-1 ${contentColorClass}`}>•</span> */}
                        <span className={`flex-shrink-0 w-3 h-3 mt-1 bg-blue-500 rounded-sm`}></span>
                        <p className={`flex-1 text-sm md:text-base ${contentColorClass}`}>
                          {point}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}