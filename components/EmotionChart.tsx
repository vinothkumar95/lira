import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import { EmotionData } from '../types';

interface EmotionChartProps {
  data: EmotionData[];
}

const EmotionChart: React.FC<EmotionChartProps> = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full h-64 md:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#0f766e" strokeOpacity={0.4} />
          <PolarAngleAxis 
            dataKey="name" 
            tick={{ fill: '#ccfbf1', fontSize: 11, fontFamily: 'Cinzel' }} 
          />
          <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
          <Radar
            name="Intensity"
            dataKey="intensity"
            stroke="#14b8a6"
            strokeWidth={1}
            fill="#0d9488"
            fillOpacity={0.3}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#02121c', borderColor: '#115e59', color: '#ccfbf1', fontSize: '12px' }}
            itemStyle={{ color: '#2dd4bf' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmotionChart;