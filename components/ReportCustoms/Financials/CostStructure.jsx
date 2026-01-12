import React from 'react';
import FinanceBarChart from './FinanceBarChart';
import { useTheme } from '@/context/ThemeContext';
import ShowSourcesBtn from '../ShowSoucesBtn';

export default function CostStructure({ data, onShowSources }) {
  const { theme } = useTheme();

  const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
  const subHeadingColorClass = theme === 'light' ? 'text-gray-800' : 'text-white';
  const contentColorClass = theme === 'light' ? 'text-gray-700' : 'text-gray-400';

  const majorCosts = data?.major_costs?.points || [];

  return (
    <div className={`p-4 mt- border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>

      <div className=' flex items-center justify-between'>

        <div className="flex items-center gap-2 mb-6">
          {/* <VrioIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} /> */}
          <h1 className={`text-xl md:text-2xl font-semibold ${headingColorClass}`}>
            Cost structure and Profitability
          </h1>
        </div>
        <ShowSourcesBtn sectionId='financials' onShowSources={onShowSources} />

      </div>

      <div className="flex flex-col lg:flex-row gap-6 md:m-5 md:mt-10">
        <div className="flex-1 min-w-[300px] min-h-[320px]">
          <FinanceBarChart
            data={data.chart_data}
            currency={data.currency}
            scaleUnit={data.scale_unit}
          />
        </div>

        <div className="my-5 mx-2 md:m-5 lg:max-w-md">
          <div className="flex items-center gap-2 mb-3">
            <h3 className={`text-lg md:text-xl font-semibold ${subHeadingColorClass}`}>
              Major Costs
            </h3>
          </div>
          {majorCosts.length > 0 && (
            <ul className="list-none space-y-2 pl-2">
              {majorCosts.map((point, index) => (
                <li key={index} className="flex items-center gap-2">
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
    </div>
  );
}


