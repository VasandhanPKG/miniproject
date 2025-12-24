import React from 'react';
import { Home, Moon, Sun, Plane } from 'lucide-react';
import type { DevicesState } from '../types';

interface ModesProps {
    onSetMode: (settings: Partial<DevicesState>) => void;
}

const modes: { name: string; description: string; icon: React.ReactNode; settings: Partial<DevicesState> }[] = [
    {
        name: 'Home',
        description: 'Standard operating mode for when you are home.',
        icon: <Home className="w-10 h-10 text-cyan-400" />,
        settings: { led_red: 'ON', led_blue: 'OFF', relay1: 'ON', relay2: 'OFF' },
    },
    {
        name: 'Away',
        description: 'Turns off all devices to save energy.',
        icon: <Plane className="w-10 h-10 text-yellow-400" />,
        settings: { led_red: 'OFF', led_blue: 'OFF', relay1: 'OFF', relay2: 'OFF' },
    },
    {
        name: 'Night',
        description: 'Low-light mode for sleeping.',
        icon: <Moon className="w-10 h-10 text-purple-400" />,
        settings: { led_red: 'OFF', led_blue: 'ON', relay1: 'OFF', relay2: 'OFF' },
    },
     {
        name: 'All On',
        description: 'Activates all connected devices.',
        icon: <Sun className="w-10 h-10 text-red-400" />,
        settings: { led_red: 'ON', led_blue: 'ON', relay1: 'ON', relay2: 'ON' },
    },
];

export const Modes: React.FC<ModesProps> = ({ onSetMode }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {modes.map((mode) => (
                <div key={mode.name} className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-lg hover:border-cyan-500/50 transition-colors duration-300 flex flex-col justify-between items-center text-center">
                    <div className="mb-4">
                        {mode.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-100 mb-2">{mode.name}</h3>
                    <p className="text-sm text-gray-400 mb-6 flex-grow">{mode.description}</p>
                    <button
                        onClick={() => onSetMode(mode.settings)}
                        className="w-full py-2 px-4 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-white font-bold transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500"
                    >
                        Activate
                    </button>
                </div>
            ))}
        </div>
    );
};
