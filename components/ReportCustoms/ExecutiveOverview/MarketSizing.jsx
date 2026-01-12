import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { MarketSizingIcon } from '@/components/Icons/CustomIcons';
import ShowSourcesBtn from '../ShowSoucesBtn';

const MarketSizing = ({ data, onShowSources }) => {
    const { theme } = useTheme();

    const labelTextColor = theme === "light" ? "text-gray-800" : "text-white";
    const labelDescriptionColor = theme === "light" ? "text-gray-600" : "text-gray-400";
    const iconColorClass = 'text-violet-600';

    const marketData = [
        data?.TAM,
        data?.SAM,
        data?.SOM
    ];

    const circleSizes = {
        large: ' w-60 h-60  md:w-90 md:h-90',
        medium: 'w-45 h-45 md:w-70 md:h-70',
        small: ' w-30 h-30 md:w-40 md:h-40',
    };

    return (
        <>
            <div className='mt-15 md:mt-20 p-4'>
                <div className=' flex items-center justify-between'>

                    <div className="flex items-center gap-2 ">
                        <MarketSizingIcon
                            className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`}
                        />
                        <h1 className={`text-xl md:text-2xl font-semibold ${theme === "light" ? "text-gray-900" : "text-gray-200"}`}>
                            Market Sizing
                        </h1>
                    </div>
                    <ShowSourcesBtn sectionId='market_size_estimation' onShowSources={onShowSources} />
                </div>
                <div className=" flex flex-col md:flex-row items-center justify-center md:gap-20 text-white rounded-xl">

                    {/* visual */}
                    <div className="my-4 md:m-5 p-2 md:p-4 relative w-60 h-60 md:w-100 md:h-100 flex items-center justify-center">
                        <div className={`absolute bottom-0 ${circleSizes.large} rounded-full ${marketData[0].colour} flex items-center justify-center text-sm md:text-lg font-bold text-white`} >
                            <span className=' absolute bottom-50 md:bottom-75'>{marketData[0].value}</span>
                        </div>
                        <div className={`absolute bottom-0 ${circleSizes.medium} rounded-full ${marketData[1].colour} flex items-center justify-center text-sm md:text-lg font-bold text-white`} >
                            <span className=' absolute bottom-32  md:bottom-45'>{marketData[1].value}</span>
                        </div>
                        <div className={`absolute bottom-0 ${circleSizes.small} rounded-full ${marketData[2].colour} flex items-center justify-center text-sm md:text-lg font-bold text-white`}>
                            <span>{marketData[2].value}</span>
                        </div>
                    </div>

                    {/* side text tam/sam/som */}
                    <div className="space-y-5">
                        {marketData.map((item, index) => (
                            <div key={index} className="my-1 md:m-0 p-2 md:p-3 flex items-start gap-3">
                                <div className={`w-4 h-4 mt-1 ${item.colour} rounded-sm flex-shrink-0`} />
                                <div>
                                    <h3 className={`font-semibold md:text-lg ${labelTextColor}`}>{item.label}</h3>
                                    <p className={`text-sm md:text-base ${labelDescriptionColor}`}>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </>
    );
};

export default MarketSizing;