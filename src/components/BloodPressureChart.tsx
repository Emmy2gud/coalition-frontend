import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { DiagnosisHistory } from '../services/patientService';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface BloodPressureChartProps {
  data: DiagnosisHistory[];
}

const BloodPressureChart: React.FC<BloodPressureChartProps> = ({ data }) => {
  // Take 6 most recent months and show them chronologically
  const chartData = data.slice(0, 6).reverse().map(d => ({
    name: `${d.month.substring(0, 3)}, ${d.year}`,
    systolic: d.blood_pressure.systolic.value,
    diastolic: d.blood_pressure.diastolic.value,
    systolicLevels: d.blood_pressure.systolic.levels,
    diastolicLevels: d.blood_pressure.diastolic.levels,
  }));

  const latest = chartData[chartData.length - 1];

  return (
    <div className="bg-[#F4F0FE] rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold text-[#072635]">Blood Pressure</h3>
        <div className="flex items-center gap-1 text-sm text-[#072635]">
          <span>Last 6 months</span>
          <ChevronDown size={16} />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Chart Area */}
        <div className="flex-grow h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#CBC8D4" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#072635', fontSize: 12, fontFamily: 'Manrope' }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#072635', fontSize: 12, fontFamily: 'Manrope' }}
                domain={[60, 180]}
                ticks={[60, 80, 100, 120, 140, 160, 180]}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                itemStyle={{ fontFamily: 'Manrope', fontSize: '12px' }}
              />
              <Line 
                type="monotone" 
                dataKey="systolic" 
                stroke="#C26EB4" 
                strokeWidth={3} 
                dot={{ r: 6, fill: '#E66FD2', stroke: '#FFF', strokeWidth: 2 }}
                activeDot={{ r: 8 }}
              />
              <Line 
                type="monotone" 
                dataKey="diastolic" 
                stroke="#7E6CAB" 
                strokeWidth={3} 
                dot={{ r: 6, fill: '#8C6FE6', stroke: '#FFF', strokeWidth: 2 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend/Info Area */}
        <div className="flex flex-col gap-6 min-w-[140px]">
          {/* Systolic */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-[#E66FD2]" />
              <span className="text-sm font-bold text-[#072635]">Systolic</span>
            </div>
            <div className="text-2xl font-bold text-[#072635]">{latest?.systolic}</div>
            <div className="flex items-center gap-1 text-sm text-[#072635]">
              <ChevronUp size={16} fill="#072635" />
              <span>{latest?.systolicLevels}</span>
            </div>
          </div>
          
          <div className="h-[1px] bg-[#CBC8D4]" />

          {/* Diastolic */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-3.5 h-3.5 rounded-full bg-[#8C6FE6]" />
              <span className="text-sm font-bold text-[#072635]">Diastolic</span>
            </div>
            <div className="text-2xl font-bold text-[#072635]">{latest?.diastolic}</div>
            <div className="flex items-center gap-1 text-sm text-[#072635]">
              <ChevronDown size={16} fill="#072635" />
              <span>{latest?.diastolicLevels}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BloodPressureChart;
