"use client";

import React from 'react';
import data from "@/Data/data"; // Adjust path if needed.  `@` alias is common in Next.js.
import { useTheme } from '@/context/ThemeContext';  // Adjust path if needed.

const PlanTable = () => {
    const { theme } = useTheme();
    const isLightTheme = theme === "light";

    const textMainColorClass = isLightTheme ? "text-gray-900" : "text-gray-100";
    const textSecondaryColorClass = isLightTheme ? "text-gray-500" : "text-gray-400";
    const borderColorClass = isLightTheme ? "border-[#8A2BE2]" : "border-[#5a189a]"; // Darker purple for dark mode
    const cellTextColorClass = isLightTheme ? "text-gray-800" : "text-gray-200";
    const checkmarkFillClass = isLightTheme ? "#7121bb" : "#9d4edd"; // Lighter purple for dark mode
    const mobileCardBgClass = isLightTheme ? "bg-white" : "bg-gray-800";
    const mobileCardShadowClass = isLightTheme ? "shadow-md" : "shadow-lg shadow-gray-700 border border-gray-400";
    const mobileCardBorderClass = isLightTheme ? "border-gray-300" : "border-gray-700";

    return (
        <div className="container mx-auto my-20">
            <header className="text-center mb-10">
                <h1 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl md:mb-4 font-extrabold ${textMainColorClass}`}>
                    Plans Comparison
                </h1>
                <p className={`mt-2 text-sm md:text-lg ${textSecondaryColorClass}`}>
                    Find the perfect plan that matches your research goals.
                </p>
            </header>

            {/* Mobile Card View */}
            <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.PlanTableData.plans.map((plan, index) => (
                    <div key={index} className={`${mobileCardBgClass} ${mobileCardShadowClass} rounded-lg p-6 mx-4`}>
                        <div className={`text-center border-b ${mobileCardBorderClass}`}>
                            <h3 className={`text-xl font-semibold mb-2 ${textMainColorClass}`}>{plan.name}</h3>
                            <div className={`text-lg mb-3 font-semibold ${textSecondaryColorClass}`}>{plan.price}</div>
                        </div>

                        {/* Feature List for Card View */}
                        <ul className="mb-4 mt-3">
                            {data.PlanTableData.featureNames.map((feature, featureIndex) => (
                                <li key={featureIndex} className="py-2">
                                    <div className="flex justify-between">
                                        <div className={textMainColorClass}>{feature}</div>
                                        {typeof data.PlanTableData.featureData[feature][index] === 'boolean' ? (
                                            data.PlanTableData.featureData[feature][index] ? (
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 64 64"
                                                    style={{ fill: checkmarkFillClass }}
                                                >
                                                    <path d="M32,6C17.641,6,6,17.641,6,32c0,14.359,11.641,26,26,26s26-11.641,26-26C58,17.641,46.359,6,32,6z M29.081,42.748	l-10.409-9.253l2.657-2.99l7.591,6.747L44,21l3.414,3.414L29.081,42.748z" />
                                                </svg>
                                            ) : (
                                                <span className="text-red-500">
                                                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" className="w-7 h-7 inline" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path>
                                                    </svg>
                                                </span>
                                            )
                                        ) : (
                                            <span className={`${textMainColorClass} ml-1`}>{data.PlanTableData.featureData[feature][index]}</span>
                                        )}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block">
                <table className="table-auto w-full">
                    <thead>
                        <tr className={`border-b ${borderColorClass}`}>
                            <th className={`md:text-xl text-left md:px-5 md:py-10 ${textMainColorClass}`}>Main Features</th>
                            {data.PlanTableData.plans.map((plan, index) => (
                                <th key={index} className={`border-l ${borderColorClass}`}>
                                    <div className='flex-col'>
                                        <div className={`md:text-xl ${textMainColorClass}`}>{plan.name}</div>
                                        <div className={textSecondaryColorClass}>{plan.price}</div>
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.PlanTableData.featureNames.map((feature, index) => (
                            <tr key={index}>
                                <td className={`px-8 py-5 font-semibold ${textMainColorClass} text-lg`}>{feature}</td>
                                {data.PlanTableData.plans.map((plan, planIndex) => {
                                    const featureValue = data.PlanTableData.featureData[feature][planIndex];
                                    return (
                                        <td key={planIndex} className={`md:px-4 md:py-2 text-center ${cellTextColorClass} border-l ${borderColorClass}`}>
                                            {typeof featureValue === 'boolean' ? (
                                                featureValue ? (
                                                    <svg
                                                        className='mx-auto'
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 64 64"
                                                        style={{ fill: checkmarkFillClass }}
                                                    >
                                                        <path d="M32,6C17.641,6,6,17.641,6,32c0,14.359,11.641,26,26,26s26-11.641,26-26C58,17.641,46.359,6,32,6z M29.081,42.748	l-10.409-9.253l2.657-2.99l7.591,6.747L44,21l3.414,3.414L29.081,42.748z" />
                                                    </svg>
                                                ) : (
                                                    <span className="text-red-500">
                                                        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 20 20" aria-hidden="true" className="w-7 h-7 mx-auto" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
                                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 0-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path>
                                                        </svg>
                                                    </span>
                                                )
                                            ) : (
                                                <span className={cellTextColorClass}>{featureValue}</span>
                                            )}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PlanTable;