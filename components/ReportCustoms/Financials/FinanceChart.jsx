// Make sure this component is treated as a Client Component
'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name, value, color, actualProfit }) => {
    if (percent < 0.03) return null;

    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const radiusForLineEnd = outerRadius + 25;
    const x1 = cx + radius * Math.cos(-midAngle * RADIAN);
    const y1 = cy + radius * Math.sin(-midAngle * RADIAN);
    const x2 = cx + (outerRadius + 5) * Math.cos(-midAngle * RADIAN);
    const y2 = cy + (outerRadius + 5) * Math.sin(-midAngle * RADIAN);
    const ex = cx + radiusForLineEnd * Math.cos(-midAngle * RADIAN);
    const ey = cy + radiusForLineEnd * Math.sin(-midAngle * RADIAN);
    const textAnchor = Math.cos(-midAngle * RADIAN) >= 0 ? 'start' : 'end';

    const displayValue = (name === 'Net Profit' || name === 'Net Loss') ? actualProfit : value;
    const formattedValue = `$${displayValue.toLocaleString('en-IN')}`;

    return (
        <g>
            <path d={`M${x1},${y1}L${x2},${y2}L${ex},${ey}`} stroke={color} fill="none" />
            <circle cx={ex} cy={ey} r={2} fill={color} stroke="none" />
            <text x={ex + (Math.cos(-midAngle * RADIAN) >= 0 ? 1 : -1) * 8} y={ey} textAnchor={textAnchor} fill="#333" fontSize="90%">
                {`${name}`}
            </text>
            <text x={ex + (Math.cos(-midAngle * RADIAN) >= 0 ? 1 : -1) * 8} y={ey} dy={12} textAnchor={textAnchor} fill="#666" fontSize="85%">
                {formattedValue}
            </text>
            {value !== 0 && (
                <text x={ex + (Math.cos(-midAngle * RADIAN) >= 0 ? 1 : -1) * 8} y={ey} dy={24} textAnchor={textAnchor} fill="#999" fontSize="80%">
                    {`(${(percent * 100).toFixed(0)}%)`}
                </text>
            )}
        </g>
    );
};

const FinanceChart = ({ data }) => {

    if (!data || !Array.isArray(data) || data.length === 0) {
        return null;
    }

    return (
        <div className="container">
            {data.map((item, index) => {
                const renderLabelWithProfit = (props) => renderCustomizedLabel({ ...props, actualProfit: item.actualProfit });

                if (!item.chartData || !Array.isArray(item.chartData) || item.chartData.length === 0) {
                    return null;
                }

                return (
                    <div key={item.yearLabel || index} className="chartWrapper">
                        <ResponsiveContainer width="100%" height={350}>
                            <PieChart margin={{ top: 30, right: 30, bottom: 30, left: 30 }}>
                                <Pie
                                    data={item.chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={70}
                                    fill="#8884d8"
                                    dataKey="value"
                                    labelLine={false}
                                    label={renderLabelWithProfit}
                                    paddingAngle={2}
                                >
                                    {item.chartData.map((entry, idx) => (
                                        <Cell key={`cell-${idx}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <text
                                    x="50%" y="50%"
                                    textAnchor="middle" dominantBaseline="middle"
                                    style={{ fontSize: '1.1em', fontWeight: 'bold', fill: '#333' }}
                                >
                                    {item.yearLabel}
                                </text>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                );
            })}

            <style jsx>{`
              .container {
                display: flex;
                flex-wrap: wrap;
                gap: 20px;
                justify-content: center;
                width: 100%;
                padding: 20px 0;
              }

              .chartWrapper {
                width: 95%;
                max-width: 400px;
                flex-grow: 1;
                flex-shrink: 0;
              }

              @media (min-width: 768px) {
                .chartWrapper {
                  width: calc(50% - 20px);
                  max-width: 500px;
                  flex-grow: 0;
                }
              }
            `}</style>
        </div>
    );
};

export default FinanceChart;