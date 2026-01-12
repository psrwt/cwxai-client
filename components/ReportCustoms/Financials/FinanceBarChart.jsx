'use client';

import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ReferenceLine,
    ResponsiveContainer,
} from 'recharts';
import { useTheme } from '@/context/ThemeContext';

const FinanceBarChart = ({ data, currency = 'USD', scaleUnit = 'millions' }) => {
    const { theme } = useTheme();

    if (!Array.isArray(data) || data.length === 0) return null;

    const chartThemeColors = {
        grid: theme === 'light' ? '#e0e0e0' : '#1C1F2A',
        axisText: theme === 'light' ? '#333333' : '#FFFFFF',
        zeroLine: theme === 'light' ? '#999999' : '#FFFFFF',
        tooltipBg: theme === 'light' ? '#ffffff' : '#1A1E29',
        tooltipText: theme === 'light' ? '#333333' : '#FFFFFF',
        legendText: theme === 'light' ? '#333333' : '#FFFFFF',
        containerBg: theme === 'light' ? '#ffffff' : '#060B14',
        containerBorder: theme === 'light' ? '1px solid #e0e0e0' : '1px solid #1C1F2A',
    };

    const barColors = {
        revenue: '#8A2BE2',
        cost: '#FF6B6B',
        profit: '#00C49F',
    };

    const formatCurrency = (value) => {
        const symbol = currency === 'USD' ? '$' : currency === 'INR' ? '₹' : '';
        const absValue = Math.abs(value);
        return value < 0 ? `-${symbol}${absValue.toLocaleString()}` : `${symbol}${absValue.toLocaleString()}`;
    };

    return (
        <div
            style={{
                height: '100%', // Ensure height fills parent
                minHeight: '320px', // Prevent collapse
            }}
        >
            <ResponsiveContainer width="100%" height={300}>
                <BarChart
                    data={data}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                    <CartesianGrid stroke={chartThemeColors.grid} strokeDasharray="3 3" />
                    <XAxis dataKey="name" stroke={chartThemeColors.axisText} />
                    <YAxis
                        stroke={chartThemeColors.axisText}
                        label={{
                            value: `${currency} (${scaleUnit})`,
                            angle: -90,
                            position: 'insideLeft',
                            fill: chartThemeColors.axisText,
                            offset: -10,
                        }}
                        domain={['auto', 'auto']}
                        tickFormatter={formatCurrency}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: chartThemeColors.tooltipBg,
                            border: 'none',
                            color: chartThemeColors.tooltipText,
                        }}
                        labelStyle={{ color: chartThemeColors.tooltipText }}
                        itemStyle={{ color: chartThemeColors.tooltipText }}
                        formatter={(value, name) => [`${formatCurrency(value)} ${scaleUnit}`, name]}
                    />
                    <Legend wrapperStyle={{ color: chartThemeColors.legendText, paddingTop: '10px' }} />
                    <ReferenceLine y={0} stroke={chartThemeColors.zeroLine} />
                    <Bar dataKey="revenue" name="Revenue" fill={barColors.revenue} />
                    <Bar dataKey="cost" name="Cost" fill={barColors.cost} />
                    <Bar dataKey="profit" name="Profit" fill={barColors.profit} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default FinanceBarChart;
