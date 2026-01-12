import React from 'react';
import {
    Radar,
    RadarChart as RechartsRadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
    Legend,
    Tooltip,
} from 'recharts';

// Custom Tooltip component
const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div style={{
                background: 'white',
                border: '1px solid #ccc',
                padding: '10px',
                borderRadius: '5px',
                fontSize: '14px'
            }}>
                <strong className='text-gray-800'>{label}</strong>
                <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0 0' }}>
                    {payload.map((entry, index) => (
                        <li key={`item-${index}`} style={{ color: entry.stroke }}>
                            <span style={{ marginRight: '6px' }}>●</span>{entry.name}: {entry.value}
                        </li>
                    ))}
                </ul>
            </div>
        );
    }

    return null;
};

// Define color palette for dynamically assigned series
const colorPalette = ['#14b8a6', '#6366f1', '#f43f5e', '#f97316', '#10b981', '#3b82f6'];

const RadarChart = ({data}) => {

    // Dynamically get all keys except "subject"
    const dataKeys = Object.keys(data[0]).filter(key => key !== 'subject');

    return (
        <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
                <RechartsRadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" />
                    <PolarRadiusAxis angle={30} domain={[0, 10]} />
                    {dataKeys.map((key, index) => (
                        <Radar
                            key={key}
                            name={key}
                            dataKey={key}
                            stroke={colorPalette[index % colorPalette.length]}
                            fill={colorPalette[index % colorPalette.length]}
                            fillOpacity={0.6}
                        />
                    ))}
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                </RechartsRadarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RadarChart;
