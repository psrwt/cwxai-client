import React, { useState, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
import {
    TrendingUpIcon,
    GearIcon,
    LightBulbIcon,
    CurrencyDollarIcon,
} from '@/components/Icons/CustomIcons';

// Map icon names from JSON to custom SVG components
const iconMap = {
    'trending-up': TrendingUpIcon,
    'gear': GearIcon,
    'light_bulb': LightBulbIcon,
    'dollar-sign': CurrencyDollarIcon,
};

const FeasibilityScoreMetrics = ({ metrics, feasibilityScore }) => {
    const { theme } = useTheme();
    // State for the progress bar animation
    const [progressBarWidth, setProgressBarWidth] = useState(0);
    // State to hold the displayed metric values for the random effect
    const [displayedMetrics, setDisplayedMetrics] = useState({});
    // State to hold the displayed feasibility score value for the random effect
    const [displayedFeasibilityScore, setDisplayedFeasibilityScore] = useState(0);

    // Effect for the progress bar animation (kept from previous version)
    useEffect(() => {
        if (feasibilityScore && feasibilityScore.max > 0) {
            const targetWidth = (feasibilityScore.value / feasibilityScore.max) * 100;
            const timer = setTimeout(() => {
                setProgressBarWidth(targetWidth);
            }, 100); // Small delay to allow initial render

            return () => clearTimeout(timer);
        }
    }, [feasibilityScore]);

    // Effect for the random number animation for metrics and feasibility score
    useEffect(() => {
        if (!metrics || !feasibilityScore) return;

        const duration = 500; // Animation duration in ms
        const intervalTime = 55; // Interval frequency in ms
        const steps = duration / intervalTime;
        let currentStep = 0;

        // Initialize displayed values to 0 or null before animation starts
        const initialMetrics = {};
        metrics.forEach(metric => { initialMetrics[metric.label] = 0; });
        setDisplayedMetrics(initialMetrics);
        setDisplayedFeasibilityScore(0);

        const interval = setInterval(() => {
            currentStep++;

            // Update metrics with random numbers
            const randomMetrics = {};
            metrics.forEach(metric => {
                // Generate random number between 0 and 100 (or metric.max if applicable)
                randomMetrics[metric.label] = Math.floor(Math.random() * 101);
            });
            setDisplayedMetrics(randomMetrics);

            // Update feasibility score with a random number
            setDisplayedFeasibilityScore(Math.floor(Math.random() * (feasibilityScore.max + 1)));


            if (currentStep >= steps) {
                clearInterval(interval);
                // Set the final actual values after the animation duration
                const finalMetrics = {};
                metrics.forEach(metric => { finalMetrics[metric.label] = metric.value; });
                setDisplayedMetrics(finalMetrics);
                setDisplayedFeasibilityScore(feasibilityScore.value);
            }
        }, intervalTime);

        // Cleanup interval on component unmount or if data changes
        return () => clearInterval(interval);

    }, [metrics, feasibilityScore]); // Rerun effect if metrics or feasibilityScore props change


    const textColor = theme === 'light' ? 'text-gray-800' : 'text-white';
    const labelColor = theme === 'light' ? 'text-gray-600' : 'text-gray-200';
    const metricCardBg = theme === 'light' ? 'bg-gray-100' : 'bg-zinc-800 border border-zinc-700';
    const iconColorClass = 'text-violet-600';
    const scoreValueColor = 'text-purple-500';
    const progressBarBg = 'bg-[#3F51B5]';
    const progressBarContainerBg = theme === 'light' ? 'bg-gray-300' : 'bg-zinc-700';

    if (!metrics || !feasibilityScore) {
        return null;
    }

    return (
        <div className={`mt-6 ${textColor}`}>
            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
                {metrics.map((metric, index) => {
                    const IconComponent = iconMap[metric.icon];
                    if (!IconComponent) return null;

                    return (
                        <div key={index} className={`p-3 md:p-4 flex flex-col justify-between rounded-lg ${metricCardBg}`}>
                            <div className="flex flex-col text-center md:flex-row items-center mb-1 md:mb-2">
                                <IconComponent
                                    className={`w-6 h-6 md:w-7 md:h-7 mr-1 md:mr-2 ${iconColorClass}`}
                                />
                                <p className={`text-sm md:text-base font-semibold ${labelColor}`}>{metric.label}</p>
                            </div>
                            {/* Display the animated value from state */}
                            <p className="text-lg md:text-2xl text-center font-bold">{displayedMetrics[metric.label] !== undefined ? displayedMetrics[metric.label] : metric.value}%</p>
                        </div>
                    );
                })}
            </div>

            <div className="mt-6">
                <div className={`w-full ${progressBarContainerBg} h-3 rounded-full overflow-hidden`}>
                    <div
                        className={`${progressBarBg} h-full transition-all duration-1000 ease-out`}
                        style={{ width: `${progressBarWidth}%` }}
                        role="progressbar"
                        aria-valuenow={feasibilityScore.value}
                        aria-valuemin="0"
                        aria-valuemax={feasibilityScore.max}
                    ></div>
                </div>
                <h3 className="text-lg font-bold text-center my-2">
                    Feasibility Score : <span className={`text-2xl text-[#3F51B5]`}>
                        {/* Display the animated feasibility score value from state */}
                        {displayedFeasibilityScore}/{feasibilityScore.max}
                    </span>
                </h3>
            </div>
        </div>
    );
};

export default FeasibilityScoreMetrics;