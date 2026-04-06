import React from 'react';
import { Wind, Thermometer, Activity } from 'lucide-react';

interface HealthMetricCardProps {
  type: 'respiratory' | 'temperature' | 'heart';
  value: number;
  unit: string;
  levels: string;
}

const HealthMetricCard: React.FC<HealthMetricCardProps> = ({ type, value, unit, levels }) => {
  const config = {
    respiratory: {
      label: 'Respiratory Rate',
      icon: <Wind size={64} className="p-4 bg-[#E0F3FA] rounded-full text-[#34A8DA]" />,
      bg: '#E0F3FA',
    },
    temperature: {
      label: 'Temperature',
      icon: <Thermometer size={64} className="p-4 bg-[#FFE6E9] rounded-full text-[#E56D7F]" />,
      bg: '#FFE6E9',
    },
    heart: {
      label: 'Heart Rate',
      icon: <Activity size={64} className="p-4 bg-[#FFE6F1] rounded-full text-[#E66FD2]" />,
      bg: '#FFE6F1',
    },
  };

  const { label, icon, bg } = config[type];

  return (
    <div style={{ backgroundColor: bg }} className="p-4 rounded-xl flex flex-col gap-3 flex-1 min-w-[200px]">
      <div className="flex flex-col gap-4">
        {icon}
        <div className="flex flex-col">
          <span className="text-base text-[#072635] font-medium">{label}</span>
          <span className="text-3xl font-extrabold text-[#072635]">{value} {unit}</span>
        </div>
      </div>
      <div className="text-sm text-[#072635] mt-2">
        {levels}
      </div>
    </div>
  );
};

export default HealthMetricCard;
