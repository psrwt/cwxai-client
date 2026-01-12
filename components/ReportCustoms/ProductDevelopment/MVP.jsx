import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { MvpIcon, FeatureIcon, TargetIcon, BusinessModelIcon, FinancialIcon, WarningIcon } from '@/components/Icons/CustomIcons'; // Placeholder icon, replace with actual icon if available
import DevelopmentTimeline from './DevelopmentTimeline';
import ShowSourcesBtn from '../ShowSoucesBtn';

export default function MVP({ data, onShowSources }) {
    const { theme } = useTheme();

    const headingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const subHeadingColorClass = theme === "light" ? "text-gray-800" : "text-white";
    const bulletTextColorClass = theme === "light" ? "text-gray-700" : "text-[#c2c2c2]";
    const iconColorClass = 'text-violet-600';

    const coreFeatures = data?.core_features;
    const targetMarketTesting = data?.target_market_and_testing;
    const businessModelFeasibility = data?.business_model_feasibility;
    const development_timeline = data?.development_timeline;
    const financialEstimates = data?.financial_estimates;
    const potentialRisks = data?.potential_risk_challenges;

    if (!coreFeatures || !targetMarketTesting || !businessModelFeasibility) {
        return null;
    }

    return (
        <div className={`p-4 my-8 border rounded-2xl ${theme === "light" ? "text-black border-gray-300" : "text-white border-gray-700"}`}>
            <div className=' flex items-center justify-between'>

                <div className="flex items-center gap-2 mb-6">
                    <MvpIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} />
                    <h1 className={` text-xl md:text-2xl font-semibold ${headingColorClass}`}>
                        MVP
                    </h1>
                </div>
                <ShowSourcesBtn sectionId='mvp' onShowSources={onShowSources} />

            </div>

            <div className='space-y-6 md:space-y-3 md:m-5'>

                {/* Core Features Section */}
                <div className="md:p-4">
                    <h3 className={`text-lg md:text-xl flex items-center font-semibold mb-4 ${subHeadingColorClass}`}>
                        <FeatureIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} />
                        {coreFeatures.title}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {coreFeatures.features && coreFeatures.features.map((feature, index) => (
                            <div key={index} className={`p-2 md:p-4 rounded-xl border-[0.5px] ${theme === "light" ? " border-gray-200" : " border-gray-800"} `}>
                                <h4 className={`text-base md:text-lg font-medium mb-2 ${subHeadingColorClass}`}>
                                    {feature.name}
                                </h4>
                                <p className={`text-sm md:text-base ${bulletTextColorClass}`}>
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <DevelopmentTimeline data={development_timeline} />

                {/* Target Market and Testing Section */}
                <div className="md:p-4">
                    <h3 className={`text-lg md:text-xl flex items-center font-semibold mb-4 ${subHeadingColorClass}`}>
                        <TargetIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} />
                        {targetMarketTesting.title}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 md:gap-6">
                        {["primary_users", "early_adopters", "market_validation_plan"].map((key) => {
                            const section = targetMarketTesting[key];
                            return (
                                <div key={key} className='my-3 md:my-0 p-2 md:p-4'>
                                    <h4 className={`text-base md:text-lg font-medium mb-3 ${subHeadingColorClass}`}>
                                        {section.title}
                                    </h4>
                                    {section.points && (
                                        <ul className="list-none space-y-2 pl-0">
                                            {section.points.map((point, pointIndex) => (
                                                <li key={pointIndex} className="flex items-start">
                                                    <span className="flex-shrink-0 w-3 h-3 m-1 bg-violet-500 rounded-sm"></span>
                                                    <p className={`flex-1 ml-1 text-sm md:text-base ${bulletTextColorClass}`}>
                                                        {point}
                                                    </p>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Business model & feasibility Section */}
                <div className="p-2 md:p-4">
                    <h3 className={`text-lg md:text-xl flex items-center font-semibold mb-4 ${subHeadingColorClass}`}>
                        <BusinessModelIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} />
                        {businessModelFeasibility.title}
                    </h3>
                    {businessModelFeasibility.points && (
                        <ul className="list-none space-y-2 pl-2 md:pl-5">
                            {businessModelFeasibility.points.map((point, pointIndex) => (
                                <li key={pointIndex} className="flex items-start">
                                    <span className={`flex-shrink-0 mr-2 ${bulletTextColorClass}`}>•</span>
                                    <p className={`flex-1 text-sm md:text-base ${bulletTextColorClass}`}>
                                        {point}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Financial Estimates Section */}
                {financialEstimates && (
                    <div className="p-2 md:p-4 rounded-md">
                        <h3 className={`text-lg md:text-xl flex items-center font-semibold mb-4 ${subHeadingColorClass}`}>
                            <FinancialIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 ${iconColorClass}`} />
                            {financialEstimates.title}
                        </h3>
                        <ul className="list-none space-y-3 pl-2 md:pl-5">
                            <li className={`text-sm md:text-base ${bulletTextColorClass}`}>
                                <strong className='font-extrabold'>MVP Development Cost:</strong> {financialEstimates.mvp_development_cost}
                            </li>
                            <li className={`text-sm md:text-base ${bulletTextColorClass}`}>
                                <strong className='font-extrabold'>Projected CAC:</strong> {financialEstimates.projected_cac}
                            </li>
                            <li className={`text-sm md:text-base ${bulletTextColorClass}`}>
                                <strong className='font-extrabold'>Break-Even Timeline:</strong> {financialEstimates.break_even_timeline}
                            </li>
                        </ul>
                    </div>
                )}

                {/* Potential Risks & Challenges Section */}
                {potentialRisks && (
                    <div className="my-3 md:my-0 p-2 md:p-4 rounded-md">
                        <h3 className={`text-lg md:text-xl flex items-center font-semibold mb-4 ${subHeadingColorClass}`}>
                            <WarningIcon className={`w-6 h-6 md:w-8 md:h-8 mr-1 md:mr-2 text-red-500`} />
                            {potentialRisks.title}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className='pl-2 md:pl-5'>
                                <h4 className={`md:text-lg font-medium mb-2 ${subHeadingColorClass}`}>Local Risks</h4>
                                <ul className="list-disc list-inside space-y-2">
                                    {potentialRisks.local_risks.map((risk, index) => (
                                        <li key={index} className={`text-sm md:text-base flex ${bulletTextColorClass}`}>
                                            <span className="flex-shrink-0 w-2 h-2 m-2 bg-red-500 rounded-full"></span>
                                            <p>{risk}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className='pl-2 md:pl-5'>
                                <h4 className={`md:text-lg font-medium mb-2 ${subHeadingColorClass}`}>Global Risks</h4>
                                <ul className="list-disc list-inside space-y-2">
                                    {potentialRisks.global_risks.map((risk, index) => (
                                        <li key={index} className={`text-sm md:text-base flex ${bulletTextColorClass}`}>
                                            <span className="flex-shrink-0 w-2 h-2 m-2 bg-red-500 rounded-full"></span>
                                            <p>{risk}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
