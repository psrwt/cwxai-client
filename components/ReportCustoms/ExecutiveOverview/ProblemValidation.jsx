import React from 'react';
import { useTheme } from '@/context/ThemeContext';

import { SearchZoomIcon } from '@/components/Icons/CustomIcons';
import ShowSourcesBtn from '../ShowSoucesBtn';

export const ProblemValidation = ({ data, onShowSources }) => {
  const { theme } = useTheme();

  const iconColorClass = 'text-violet-600';
  const headingColorClass = theme === "light" ? "text-gray-900" : "text-gray-200";
  const contentColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
  const bulletColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className={`mt-15 md:mt-20 p-4 border-2 rounded-2xl  ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>

      <div className=' flex items-center justify-between'>

        <div className="flex items-center gap-2 ">
          <SearchZoomIcon
            className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`}
          />
          <h1 className={`text-xl md:text-2xl font-semibold ${theme === "light" ? "text-gray-900" : "text-gray-200"}`}>
            Problem Validation
          </h1>
        </div>

        <ShowSourcesBtn sectionId='problem_validation' onShowSources={onShowSources} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {data.map((section, index) => {
          const filteredContent = section.content?.filter(point => point.trim() !== "");

          return (
            filteredContent && filteredContent.length > 0 && (
              <div key={index} className="my-3 md:m-5 p-2 md:p-4">
                <h3 className={`text-lg md:text-xl font-semibold mb-2 ${headingColorClass}`}>
                  {section.title}
                </h3>

                <ul className="list-none space-y-3 pl-0">
                  {filteredContent.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start">
                      <span className={`flex-shrink-0 mr-2 font-bold ${bulletColorClass}`}>
                        •
                      </span>
                      <p className={`flex-1 text-sm md:text-base ${contentColorClass}`}>
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )
          );
        })}
      </div>


    </div>
  );
};