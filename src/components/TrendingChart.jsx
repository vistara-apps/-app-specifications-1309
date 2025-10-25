import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export function TrendingChart({ data }) {
  const chartData = data || [
    { day: 'Mon', volume: 24 },
    { day: 'Tue', volume: 38 },
    { day: 'Wed', volume: 29 },
    { day: 'Thu', volume: 45 },
    { day: 'Fri', volume: 62 },
    { day: 'Sat', volume: 38 },
    { day: 'Sun', volume: 52 },
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-bg rounded-md p-3 shadow-card">
          <p className="text-text-primary font-medium">{label}</p>
          <p className="text-primary">
            Volume: {payload[0].value} ETH
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <XAxis 
            dataKey="day" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: 'hsl(240, 5%, 65%)' }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: 'hsl(240, 5%, 65%)' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar 
            dataKey="volume" 
            fill="hsl(221, 83%, 53%)"
            radius={[2, 2, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}