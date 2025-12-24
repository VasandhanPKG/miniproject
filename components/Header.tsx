import React from 'react';
import { BellPlus, LogOut } from 'lucide-react';
import { User } from 'firebase/auth';

interface HeaderProps {
    user: User | null;
    onLogout: () => void;
    onTestNotificationClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onLogout, onTestNotificationClick }) => {
  return (
    <header className="mb-8 relative">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Smart Switchboard Dashboard
        </h1>
        <p className="mt-2 text-lg text-gray-400">Real-time monitoring and control of your smart devices.</p>
      </div>
      
      <div className="absolute top-0 right-0 mt-2 flex items-center gap-3">
        {user && (
             <button
               onClick={onLogout}
               className="flex items-center gap-2 bg-gray-700/50 hover:bg-gray-700 text-sm text-red-400 hover:text-red-300 font-semibold py-2 px-3 rounded-lg transition-colors"
               aria-label="Logout"
             >
               <LogOut size={16} />
               <span className="hidden sm:inline">Logout</span>
             </button>
        )}
         <button 
          onClick={onTestNotificationClick}
          className="flex items-center gap-2 bg-gray-700/50 hover:bg-gray-700 text-sm text-cyan-300 font-semibold py-2 px-3 rounded-lg transition-colors"
          aria-label="Trigger a test notification"
        >
          <BellPlus size={16} />
          <span className="hidden md:inline">Test</span>
        </button>
      </div>
    </header>
  );
};