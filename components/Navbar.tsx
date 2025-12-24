import React from 'react';
import { LayoutDashboard, SlidersHorizontal, CalendarClock, UserCircle } from 'lucide-react';
import type { View } from '../types';

interface NavbarProps {
    currentView: View;
    setView: (view: View) => void;
}

const navItems: { id: View; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'modes', label: 'Modes', icon: <SlidersHorizontal size={20} /> },
    { id: 'scheduler', label: 'Scheduler', icon: <CalendarClock size={20} /> },
    { id: 'profile', label: 'Profile', icon: <UserCircle size={20} /> },
];

export const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
    return (
        <nav className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-2 mt-8 shadow-lg">
            <ul className="flex items-center justify-center space-x-2 sm:space-x-4">
                {navItems.map((item) => (
                    <li key={item.id}>
                        <button
                            onClick={() => setView(item.id)}
                            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm sm:text-base font-medium transition-colors duration-300 ${
                                currentView === item.id
                                    ? 'bg-cyan-600 text-white shadow-md'
                                    : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                            }`}
                            aria-current={currentView === item.id ? 'page' : undefined}
                        >
                            {item.icon}
                            <span className="hidden sm:inline">{item.label}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    );
};