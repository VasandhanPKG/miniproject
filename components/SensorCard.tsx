
import React from 'react';

interface SensorCardProps {
  name: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
}

export const SensorCard: React.FC<SensorCardProps> = ({ name, value, unit, icon }) => {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-lg flex items-center space-x-4">
      <div className="flex-shrink-0 p-3 bg-gray-900/50 rounded-full">
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-medium text-gray-400">{name}</h4>
        <p className="text-2xl font-bold text-gray-100">
          {value}
          <span className="text-lg font-normal text-gray-400 ml-1">{unit}</span>
        </p>
      </div>
    </div>
  );
};
