
import React from 'react';
import type { DeviceStatus } from '../types';

interface DeviceControlCardProps {
  name: string; // This will now be the device ID
  status: DeviceStatus;
  onToggle: () => void;
}

// Utility to format device ID into a friendly name
const formatDeviceName = (id: string): string => {
  if (id === 'led_red') return 'Red LED';
  if (id === 'led_blue') return 'Blue LED';
  return id.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

const StatusIndicator: React.FC<{ name: string; status: DeviceStatus }> = ({ name, status }) => {
  const isOn = status === 'ON';
  const baseClasses = 'w-4 h-4 rounded-full transition-all duration-300 flex-shrink-0';

  let stateClasses = '';

  if (isOn) {
    switch (name) {
      case 'led_red':
        stateClasses = 'bg-red-500 shadow-glow-red animate-pulse';
        break;
      case 'led_blue':
        stateClasses = 'bg-blue-500 shadow-glow-blue animate-pulse';
        break;
      default:
        // A subtle glow for the generic ON state
        stateClasses = 'bg-green-500 shadow-lg shadow-green-500/50';
        break;
    }
  } else {
    // Dimmed colors for OFF state
    switch (name) {
      case 'led_red':
        stateClasses = 'bg-red-900/50';
        break;
      case 'led_blue':
        stateClasses = 'bg-blue-900/50';
        break;
      default:
        stateClasses = 'bg-gray-600';
        break;
    }
  }

  return <div className={`${baseClasses} ${stateClasses}`}></div>;
};


export const DeviceControlCard: React.FC<DeviceControlCardProps> = ({ name, status, onToggle }) => {
  const isOn = status === 'ON';

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-lg hover:border-cyan-500/50 transition-colors duration-300 flex flex-col justify-between">
      <div className="flex items-center gap-3 mb-4">
        <StatusIndicator name={name} status={status} />
        <h3 className="text-lg font-semibold text-gray-200 truncate">{formatDeviceName(name)}</h3>
      </div>
      <button
        onClick={onToggle}
        className={`w-full py-3 rounded-lg text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ${
          isOn ? 'bg-green-600 hover:bg-green-500 focus:ring-green-500' : 'bg-gray-600 hover:bg-gray-500 focus:ring-gray-500'
        }`}
      >
        {status}
      </button>
    </div>
  );
};
